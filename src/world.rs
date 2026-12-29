//! A single-writer task board. The durable copy includes private lease
//! credentials. Public responses are explicitly projected without them.
use crate::map::{self, Place, Point};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::{
    fs, io,
    path::PathBuf,
    sync::Mutex,
    time::{SystemTime, UNIX_EPOCH},
};
use uuid::Uuid;

pub const KINDS: &[&str] = &[
    "landmark",
    "museum",
    "view",
    "metro",
    "park",
    "theater",
    "cinema",
    "shop",
    "food",
    "cafe",
    "hospital",
    "hotel",
    "university",
    "stadium",
    "lake",
    "mountain",
    "airport",
    "fuel",
];
const LEASE_SECONDS: u64 = 3600;

#[derive(Clone, Deserialize, Serialize)]
struct Task {
    title: String,
    at: Point,
    assigned: Option<String>,
    worker: Option<String>,
    until: u64,
    lease: Option<String>,
    result: Option<Place>,
    source: Option<String>,
}

impl Task {
    fn new(title: String, at: Point, assigned: Option<String>) -> Self {
        Self {
            title,
            at,
            assigned,
            worker: None,
            until: 0,
            lease: None,
            result: None,
            source: None,
        }
    }

    fn public(&self, id: usize, now: u64) -> Value {
        let status = if self.result.is_some() {
            "published"
        } else if self.until > now {
            "claimed"
        } else {
            "open"
        };
        json!({
            "id":id,"title":self.title,"at":self.at,"assigned":self.assigned,
            "status":status, "until":self.until,
            "worker": if status=="open" {None} else {self.worker.as_ref()},
            "result": self.result, "source":self.source
        })
    }
}

pub struct World {
    path: PathBuf,
    tasks: Mutex<Vec<Task>>,
    pub token: Option<String>,
}

fn time() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_secs()
}

fn text(args: &Value, key: &str, limit: usize) -> Result<String, String> {
    let value = args[key].as_str().unwrap_or("").trim();
    if value.is_empty() || value.chars().count() > limit || value.chars().any(char::is_control) {
        return Err(format!("{key} must have 1–{limit} printable characters"));
    }
    Ok(value.to_owned())
}

fn point(value: &Value) -> Result<Point, String> {
    serde_json::from_value::<Point>(value.clone())
        .ok()
        .filter(|p| map::in_bounds(*p))
        .ok_or("Expected [east, south] in metres inside the Tehran map".into())
}

impl World {
    pub fn load(path: PathBuf, token: Option<String>) -> io::Result<Self> {
        let tasks = match fs::read(&path) {
            Ok(data) => serde_json::from_slice(&data)?,
            Err(e) if e.kind() == io::ErrorKind::NotFound => vec![
                Task::new(
                    "Locate the main visitor entrance to Milad Tower".into(),
                    [-2236., -4950.],
                    None,
                ),
                Task::new(
                    "Map a public viewpoint on the shore of Chitgar Lake".into(),
                    [-16600., -5300.],
                    None,
                ),
                Task::new(
                    "Mark a public entrance to Tehran Grand Bazaar".into(),
                    [1870., 2600.],
                    None,
                ),
            ],
            Err(e) => return Err(e),
        };
        Ok(Self {
            path,
            tasks: Mutex::new(tasks),
            token,
        })
    }

    pub fn snapshot(&self) -> Value {
        let now = time();
        let tasks = self.tasks.lock().unwrap();
        let list = tasks
            .iter()
            .enumerate()
            .map(|(i, t)| t.public(i + 1, now))
            .collect::<Vec<_>>();
        json!({"tasks":list,"requiresToken":self.token.is_some(),"kinds":KINDS})
    }

    pub fn edit(&self, tool: &str, args: &Value) -> Result<Value, String> {
        let mut stored = self.tasks.lock().unwrap();
        let mut tasks = stored.clone();
        let response = Self::apply(&mut tasks, tool, args, time())?;
        // Do not announce a claim or a publication until its file is committed.
        let tmp = self.path.with_extension("json.tmp");
        fs::write(&tmp, serde_json::to_vec_pretty(&tasks).unwrap())
            .and_then(|_| fs::rename(tmp, &self.path))
            .map_err(|_| "Could not save world data")?;
        *stored = tasks;
        Ok(response)
    }

    fn apply(tasks: &mut Vec<Task>, tool: &str, args: &Value, now: u64) -> Result<Value, String> {
        let id = args["id"].as_u64().unwrap_or(0) as usize;
        match tool {
            "add_task" => {
                let at = point(&args["at"])?;
                let title = text(args, "title", 180)?;
                let assigned = args
                    .get("assigned")
                    .map(|_| text(args, "assigned", 64))
                    .transpose()?;
                tasks.push(Task::new(title, at, assigned));
                Ok(tasks.last().unwrap().public(tasks.len(), now))
            }
            "claim_task" => {
                let worker = text(args, "worker", 64)?;
                if args.get("id").is_some() && id == 0 {
                    return Err("Expected a positive task ID".into());
                }
                let (idx, t) = tasks
                    .iter_mut()
                    .enumerate()
                    .filter(|(i, t)| {
                        (id == 0 || i + 1 == id)
                            && t.result.is_none()
                            && t.until <= now
                            && t.assigned.as_ref().is_none_or(|a| a == &worker)
                    })
                    .min_by_key(|(_, t)| t.assigned.is_none())
                    .ok_or("No matching open task")?;
                t.worker = Some(worker);
                t.until = now + LEASE_SECONDS;
                t.lease = Some(Uuid::new_v4().to_string());
                Ok(json!({"task":t.public(idx+1,now),"lease":t.lease}))
            }
            "release_task" | "publish_place" => {
                let t = tasks.get_mut(id.wrapping_sub(1)).ok_or("Unknown task ID")?;
                if t.until <= now || t.lease.as_deref() != Some(&text(args, "lease", 64)?) {
                    return Err("Missing, expired or incorrect claim".into());
                }
                if tool == "publish_place" {
                    let [x, y] = point(&args["at"])?;
                    if (x - t.at[0]).hypot(y - t.at[1]) > 1500. {
                        return Err("Place must be within 1.5 km of task".into());
                    }
                    let kind = text(args, "kind", 32)?;
                    if !KINDS.contains(&kind.as_str()) {
                        return Err("Unknown map category".into());
                    }
                    let fa = args
                        .get("fa")
                        .map(|_| text(args, "fa", 100))
                        .transpose()?
                        .unwrap_or_default();
                    t.result = Some((
                        text(args, "name", 100)?,
                        fa,
                        x.round() as i32,
                        y.round() as i32,
                        kind,
                    ));
                    t.source = Some(text(args, "source", 250)?);
                } else {
                    t.worker = None;
                }
                t.until = 0;
                t.lease = None;
                Ok(t.public(id, now))
            }
            _ => Err("Unknown tool".into()),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn parallel_claims_do_not_share_or_leak_a_lease() {
        let path = std::env::temp_dir().join(format!("tehran-{}.json", Uuid::new_v4()));
        let world = World::load(path.clone(), None).unwrap();
        let claim = || world.edit("claim_task", &json!({"id":1,"worker":"agent"}));
        let (a, b) = std::thread::scope(|s| {
            let a = s.spawn(claim);
            let b = claim();
            (a.join().unwrap(), b)
        });
        assert_ne!(a.is_ok(), b.is_ok());
        let secret = a.or(b).unwrap()["lease"].clone();
        let loaded = World::load(path.clone(), None).unwrap();
        assert!(
            !loaded
                .snapshot()
                .to_string()
                .contains(secret.as_str().unwrap())
        );
        assert!(
            loaded
                .edit("release_task", &json!({"id":1,"lease":"invalid"}))
                .is_err()
        );
        loaded.edit("publish_place",&json!({"id":1,"lease":secret,"name":"Entrance","kind":"view","source":"survey","at":[-2230,-4950]})).unwrap();
        assert_eq!(
            World::load(path.clone(), None).unwrap().snapshot()["tasks"][0]["status"],
            "published"
        );
        fs::remove_file(path).unwrap();
    }
    #[test]
    fn assigned_work_has_priority_and_expiry_rejects_stale_results() {
        let mut list = vec![
            Task::new("A".into(), [0., 0.], None),
            Task::new("B".into(), [0., 0.], Some("x".into())),
        ];
        let res = World::apply(&mut list, "claim_task", &json!({"worker":"x"}), 100).unwrap();
        assert_eq!(res["task"]["id"], 2);
        assert!(
            World::apply(
                &mut list,
                "release_task",
                &json!({"id":2,"lease":res["lease"]}),
                3700
            )
            .is_err()
        );
        assert!(
            World::apply(&mut list, "claim_task", &json!({"worker":"y","id":2}), 3700).is_err()
        );
    }
}
