use std::{hint::black_box, time::Instant};

use serde_json::json;

const TASKS: [(&str, usize); 5] =
    [("64 B", 64), ("1 KB", 1024), ("4 KB", 4096), ("16 KB", 16384), ("1 MB", 1048576)];

fn main() {
    let path = std::env::args().nth(1).expect("data file");
    let data = std::fs::read(path).unwrap();
    let mut rows = Vec::new();
    for (task, size) in TASKS {
        let count = (data.len() / size).min(4096);
        let slices: Vec<&[u8]> = data.chunks_exact(size).take(count).collect();
        let ns = measure(|| {
            for slice in &slices {
                black_box(blake3::hash(slice));
            }
        });
        let digest = blake3::hash(slices[count - 1]).to_hex().to_string();
        rows.push(json!({ "library": "blake3 (official)", "task": task, "ns": ns / count as f64, "digest": digest }));
    }
    println!("{}", serde_json::to_string(&rows).unwrap());
}

fn measure(mut call: impl FnMut()) -> f64 {
    let start = Instant::now();
    loop {
        call();
        if start.elapsed().as_millis() >= 200 {
            break;
        }
    }
    let mut samples = Vec::new();
    let mut total = 0.0;
    while samples.len() < 7 || (total < 4e8 && samples.len() < 1000) {
        let from = Instant::now();
        call();
        let ns = from.elapsed().as_nanos() as f64;
        samples.push(ns);
        total += ns;
    }
    samples.sort_by(f64::total_cmp);
    samples[samples.len() / 2]
}
