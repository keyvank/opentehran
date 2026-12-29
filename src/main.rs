mod map;
mod mcp;
mod world;

use axum::{
    Json, Router,
    body::Bytes,
    extract::{Path, Query, State},
    http::{StatusCode, header},
    response::{IntoResponse, Response},
    routing::{get, post},
};
use serde::Deserialize;
use std::{env, sync::Arc};
use tower_http::{compression::CompressionLayer, services::ServeDir};

struct App {
    city: map::City,
    world: world::World,
}
type Shared = Arc<App>;

#[derive(Deserialize)]
struct Search {
    q: String,
    #[serde(default)]
    x: f32,
    #[serde(default)]
    y: f32,
}

async fn search(State(app): State<Shared>, Query(q): Query<Search>) -> Response {
    Json(app.city.search(&q.q, [q.x, q.y])).into_response()
}

async fn route(State(app): State<Shared>, Json(q): Json<map::Request>) -> Response {
    match tokio::task::spawn_blocking(move || app.city.route(&q)).await {
        Ok(Ok(route)) => Json(route).into_response(),
        Ok(Err(msg)) => (StatusCode::UNPROCESSABLE_ENTITY, msg).into_response(),
        Err(_) => StatusCode::INTERNAL_SERVER_ERROR.into_response(),
    }
}

fn vector(data: Bytes) -> Response {
    (
        [
            (header::CONTENT_TYPE, "application/octet-stream"),
            (header::CONTENT_ENCODING, "gzip"),
            (header::CACHE_CONTROL, "public, max-age=86400"),
        ],
        data,
    )
        .into_response()
}

async fn detail(State(app): State<Shared>, Path(key): Path<(i32, i32)>) -> Response {
    app.city
        .tiles
        .get(&key)
        .cloned()
        .map_or_else(|| StatusCode::NO_CONTENT.into_response(), vector)
}

#[tokio::main]
async fn main() -> std::io::Result<()> {
    let addr = env::var("TEHRAN_BIND").unwrap_or_else(|_| "127.0.0.1:8080".into());
    let token = env::var("TEHRAN_TOKEN")
        .ok()
        .filter(|s| !s.trim().is_empty());
    let path = env::var("TEHRAN_WORLD").unwrap_or_else(|_| "world.json".into());
    let state = Arc::new(App {
        city: map::City::load()?,
        world: world::World::load(path.into(), token)?,
    });
    let router = Router::new()
        .route("/mcp", post(mcp::handle))
        .route(
            "/api/world",
            get(|State(app): State<Shared>| async move { Json(app.world.snapshot()) }),
        )
        .route(
            "/api/poi",
            get(|State(app): State<Shared>| async move {
                (
                    [(header::CONTENT_TYPE, "application/json")],
                    app.city.poi.clone(),
                )
            }),
        )
        .route("/api/search", get(search))
        .route("/api/route", post(route))
        .route(
            "/api/map",
            get(|State(app): State<Shared>| async move { vector(app.city.overview.clone()) }),
        )
        .route(
            "/api/districts",
            get(|State(app): State<Shared>| async move {
                (
                    [(header::CONTENT_TYPE, "application/json")],
                    app.city.districts.clone(),
                )
            }),
        )
        .route("/api/tile/{x}/{y}", get(detail))
        .route(
            "/api/scene/{x}/{y}",
            get(
                |State(app): State<Shared>, Path(key): Path<(i32, i32)>| async move {
                    app.city
                        .scene
                        .get(&key)
                        .cloned()
                        .map_or_else(|| StatusCode::NO_CONTENT.into_response(), vector)
                },
            ),
        )
        .fallback_service(ServeDir::new("web"))
        .layer(CompressionLayer::new().gzip(true))
        .with_state(state);
    let listener = tokio::net::TcpListener::bind(&addr).await?;
    println!("OpenTehran • http://{}", listener.local_addr()?);
    axum::serve(listener, router).await
}
