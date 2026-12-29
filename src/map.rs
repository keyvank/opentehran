use axum::body::Bytes;
use flate2::read::GzDecoder;
use serde::{Deserialize, Serialize};
use std::{
    cmp::Reverse,
    collections::{BinaryHeap, HashMap, HashSet},
    fs,
    io::{self, Read},
};

/// Coordinates are local metres [east, south]. See tools/extract.py.
pub type Point = [f32; 2];
pub type Place = (String, String, i32, i32, String);
type Names = Vec<(String, String)>;

pub fn in_bounds([x, y]: Point) -> bool {
    x.abs() <= 30200. && y.abs() <= 23600.
}

fn distance(a: Point, b: Point) -> f32 {
    ((a[0] - b[0]).powi(2) + (a[1] - b[1]).powi(2)).sqrt()
}

#[derive(Clone, Copy, PartialEq, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Mode {
    Drive,
    Walk,
}

#[derive(Deserialize)]
pub struct Request {
    pub from: Point,
    pub to: Point,
    pub mode: Mode,
}

#[derive(Serialize)]
pub struct Route {
    line: Vec<Point>,
    metres: u32,
    seconds: u32,
    steps: Vec<Step>,
}

#[derive(Serialize)]
struct Step {
    at: u32,
    street: String,
    turn: &'static str,
}

#[derive(Clone, Copy, Default)]
struct Edge {
    to: u32,
    name: u32,
    speed: u8,
    flags: u8,
}

struct Vertex {
    p: Point,
    edges: Vec<Edge>,
    incoming: u8,
}

pub struct City {
    vertices: Vec<Vertex>,
    names: Names,
    index: Vec<(String, Place)>,
    pub tiles: HashMap<(i32, i32), Bytes>,
    pub scene: HashMap<(i32, i32), Bytes>,
    pub overview: Bytes,
    pub districts: Bytes,
    pub poi: Bytes,
}

fn word(s: &str) -> String {
    s.to_lowercase()
        .replace(['ي', 'ى'], "ی")
        .replace('ك', "ک")
        .replace('آ', "ا")
        .chars()
        .filter(|c| c.is_alphanumeric())
        .collect()
}

fn read_u32(data: &mut &[u8]) -> u32 {
    let (a, b) = data.split_first_chunk().expect("truncated city pack");
    *data = b;
    u32::from_le_bytes(*a)
}

impl City {
    pub fn load() -> io::Result<Self> {
        let mut vertices: Vec<Vertex> = Vec::new();
        let mut raw = Vec::new();
        GzDecoder::new(fs::File::open("data/graph.gz")?).read_to_end(&mut raw)?;
        let mut buf = raw.as_slice();
        for _ in 0..read_u32(&mut buf) {
            let p = [read_u32(&mut buf), read_u32(&mut buf)].map(|v| v as i32 as f32 * 0.1);
            vertices.push(Vertex {
                p,
                edges: Vec::new(),
                incoming: 0,
            });
        }
        while !buf.is_empty() {
            let header = read_u32(&mut buf);
            let speed = [0, 5, 12, 22, 30, 36, 44, 64, 80][header as u8 as usize];
            let flags = (header >> 8) as u8;
            let name = read_u32(&mut buf);
            let mut last = read_u32(&mut buf);
            for _ in 1..header >> 16 {
                let next = read_u32(&mut buf);
                for (from, to, access) in [
                    (last, next, flags & 3),
                    (next, last, (flags & 1) | ((flags & 4) >> 1)),
                ] {
                    if access == 0 {
                        continue;
                    }
                    vertices[from as usize].edges.push(Edge {
                        to,
                        speed,
                        name,
                        flags: access,
                    });
                    vertices[to as usize].incoming |= access;
                }
                last = next;
            }
        }
        let (names, places): (Names, Vec<Place>) = serde_json::from_slice({
            raw.clear();
            GzDecoder::new(fs::File::open("data/search.gz")?).read_to_end(&mut raw)?;
            &raw
        })?;
        let poi = serde_json::to_vec(
            &places
                .iter()
                .filter(|p| !matches!(p.4.as_str(), "street" | "district" | "place"))
                .collect::<Vec<_>>(),
        )?
        .into();
        let index = places
            .into_iter()
            .map(|p| (format!("{} {}", word(&p.0), word(&p.1)), p))
            .collect();
        Ok(City {
            vertices,
            names,
            index,
            tiles: load_tiles("data/detail.pack")?,
            scene: load_tiles("data/scene.pack")?,
            overview: fs::read("data/overview.gz")?.into(),
            districts: fs::read("data/districts.json")?.into(),
            poi,
        })
    }

    pub fn search(&self, query: &str, near: Point) -> Vec<&Place> {
        let q = word(query);
        if q.is_empty() || q.len() > 200 {
            return vec![];
        }
        let mut hits = Vec::new();
        for (text, place) in &self.index {
            if text.contains(&q) {
                let mut rank = 2;
                for name in text.split(' ') {
                    if name == q {
                        rank = 0;
                        break;
                    }
                    if name.starts_with(&q) {
                        rank = 1;
                    }
                }
                let d = distance(near, [place.2 as f32, place.3 as f32]);
                hits.push((rank, d as i32, place));
            }
        }
        hits.sort_unstable_by_key(|&(rank, d, _)| (rank, d));
        let mut seen = HashSet::new();
        hits.into_iter()
            .filter_map(|(_, _, p)| seen.insert((&p.0, &p.1)).then_some(p))
            .take(15)
            .collect()
    }

    /// Find a few alternatives in case the nearest road is disconnected.
    fn snap(&self, p: Point, mask: u8, inbound: bool) -> Vec<u32> {
        let mut options = vec![];
        for (i, v) in self.vertices.iter().enumerate() {
            let dist = distance(v.p, p);
            if dist <= 1200.
                && if inbound {
                    v.incoming & mask != 0
                } else {
                    v.edges.iter().any(|e| e.flags & mask != 0)
                }
            {
                options.push(((dist * 10.) as u32, i as u32));
            }
        }
        options.sort_unstable();
        options.into_iter().take(12).map(|(_, i)| i).collect()
    }

    pub fn route(&self, request: &Request) -> Result<Route, &'static str> {
        if !in_bounds(request.from) || !in_bounds(request.to) {
            return Err("Outside the Tehran map");
        }
        let drive = request.mode == Mode::Drive;
        let mask = if drive { 2 } else { 1 };
        let starts = self.snap(request.from, mask, false);
        let ends = self.snap(request.to, mask, true);
        if starts.is_empty() || ends.is_empty() {
            return Err("No accessible street within 1.2 km");
        }
        self.path(&starts[..1], &ends[..1], drive)
            .or_else(|| self.path(&starts, &ends, drive))
            .ok_or("These streets are not connected in this mode")
    }

    // A* costs in milliseconds, including direction-specific OSM access.
    fn path(&self, starts: &[u32], ends: &[u32], drive: bool) -> Option<Route> {
        let mut queue = BinaryHeap::new();
        let mut costs = vec![u32::MAX; self.vertices.len()];
        let mut previous = vec![None; self.vertices.len()];
        let point = |i: u32| self.vertices[i as usize].p;
        let goal = point(ends[0]);
        let mask = if drive { 2 } else { 1 };
        for &v in starts {
            let cost = (distance(point(v), point(starts[0])) * 720.) as u32;
            costs[v as usize] = cost;
            queue.push(Reverse((cost, cost, v)));
        }
        while let Some(Reverse((_, cost, v))) = queue.pop() {
            if cost != costs[v as usize] {
                continue;
            }
            if ends.contains(&v) {
                let mut path = vec![];
                let mut current = v;
                while let Some((parent, edge)) = previous[current as usize] {
                    path.push(edge);
                    current = parent;
                }
                path.reverse();
                return Some(self.describe(current, path, cost));
            }
            for &edge in &self.vertices[v as usize].edges {
                if edge.flags & mask == 0 {
                    continue;
                }
                let to = edge.to as usize;
                let speed = if drive { edge.speed as f32 } else { 4.8 };
                let next =
                    cost + (distance(point(v), point(edge.to)) * 3600. / speed).ceil() as u32;
                if next < costs[to] {
                    costs[to] = next;
                    previous[to] = Some((v, edge));
                    let h = distance(point(edge.to), goal) * if drive { 45. } else { 750. };
                    queue.push(Reverse((next + h as u32, next, edge.to)));
                }
            }
        }
        None
    }

    fn describe(&self, start: u32, edges: Vec<Edge>, cost: u32) -> Route {
        let mut line = vec![self.vertices[start as usize].p];
        line.extend(edges.iter().map(|e| self.vertices[e.to as usize].p));
        let mut steps = vec![];
        let mut d: f32 = 0.;
        for (i, e) in edges.iter().enumerate() {
            let (en, fa) = &self.names[e.name as usize];
            let name = if en.is_empty() { fa } else { en };
            if i == 0 || (e.name != edges[i - 1].name && !name.is_empty()) {
                let a = line[i.saturating_sub(1)];
                let b = line[i];
                let c = line[i + 1];
                let delta = (c[1] - b[1]).atan2(c[0] - b[0]) - (b[1] - a[1]).atan2(b[0] - a[0]);
                let turn = if i == 0 || delta.cos() > 0.88 {
                    "straight"
                } else if delta.sin() > 0. {
                    "right"
                } else {
                    "left"
                };
                steps.push(Step {
                    at: d.round() as u32,
                    street: if name.is_empty() {
                        "Local road".into()
                    } else {
                        name.clone()
                    },
                    turn,
                });
            }
            d += distance(line[i], line[i + 1]);
        }
        let metres = d.round() as u32;
        steps.push(Step {
            at: metres,
            street: "Destination".into(),
            turn: "arrive",
        });
        Route {
            line,
            metres,
            seconds: cost / 1000,
            steps,
        }
    }
}

fn load_tiles(file: &str) -> io::Result<HashMap<(i32, i32), Bytes>> {
    let pack = Bytes::from(fs::read(file)?);
    let mut buf = pack.as_ref();
    let mut tiles = HashMap::new();
    while !buf.is_empty() {
        let key = (read_u32(&mut buf) as i32, read_u32(&mut buf) as i32);
        let size = read_u32(&mut buf) as usize;
        tiles.insert(key, pack.slice_ref(&buf[..size]));
        buf = &buf[size..];
    }
    Ok(tiles)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn bundled_map_is_connected_across_tehran() {
        let city = City::load().unwrap();
        let west = [-18750., -5940.]; // Iran Mall
        let east = [12700., -4500.]; // Tehranpars
        for mode in [Mode::Drive, Mode::Walk] {
            let route = city
                .route(&Request {
                    from: west,
                    to: east,
                    mode,
                })
                .unwrap();
            assert!(distance(route.line[0], west) < 500.);
            assert!(distance(*route.line.last().unwrap(), east) < 500.);
            assert!(route.metres > distance(west, east) as u32);
            assert_eq!(route.steps.last().unwrap().at, route.metres);
            for p in route.line.iter().step_by(50) {
                assert!(
                    city.scene.contains_key(&(
                        (p[0] / 384.).floor() as i32,
                        (p[1] / 384.).floor() as i32
                    ))
                );
            }
        }
        for q in ["Azadi Tower", "برج آزادی"] {
            let hit = city.search(q, [0., 0.])[0];
            assert!(distance([hit.2 as f32, hit.3 as f32], [-5606., 29.]) < 50.);
        }
    }
}
