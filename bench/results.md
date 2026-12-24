# Results

Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.

- AMD EPYC 9V45 96-Core Processor, 8 CPUs, linux x64
- Load average: 3.0 at the start, 5.6 at the end
- Node 26.15.1, Bun 1.5.0, workerd 2026-07-01, Go 1.27.5, Rust 1.100.0, Zig 0.17.1, Blood 0.0.19, Chromium 153.0.8010.12

Times are medians for one hash, and lower is better.

## Node

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **131 ns** | **1.1 µs** | **2.5 µs** | **9.3 µs** | **564 µs** |
| @noble/hashes      |     157 ns |     1.1 µs |     5.5 µs |    19.4 µs |    1185 µs |
| blake3-wasm        |     256 ns |     1.2 µs |     4.5 µs |    17.3 µs |    1058 µs |
| blake3-wasm-rs     |     192 ns |     1.7 µs |     2.5 µs |     8.9 µs |     554 µs |
| blake3-jit         |     151 ns |     1.1 µs |     3.0 µs |    11.6 µs |     728 µs |
| hash-wasm          |     188 ns |     1.1 µs |     4.2 µs |    16.7 µs |    1058 µs |
| WebCrypto SHA-256  |    18.8 µs |    18.3 µs |    20.4 µs |    25.6 µs |     527 µs |

## Bun

| Library            |       64 B |       1 KB |       4 KB |       16 KB |        1 MB |
| ------------------ | ---------: | ---------: | ---------: | ----------: | ----------: |
| **@lukeed/blake3** | **134 ns** | **1.5 µs** | **7.4 µs** | **23.9 µs** | **1430 µs** |
| @noble/hashes      |     118 ns |     1.1 µs |     5.1 µs |     18.9 µs |     1179 µs |
| blake3-wasm        |     267 ns |     1.7 µs |     6.3 µs |     24.9 µs |     1589 µs |
| blake3-wasm-rs     |     447 ns |     4.5 µs |     7.2 µs |     27.1 µs |     1701 µs |
| blake3-jit         |     219 ns |     1.8 µs |     7.6 µs |     30.4 µs |     1948 µs |
| hash-wasm          |     287 ns |     1.7 µs |     6.4 µs |     25.3 µs |     1601 µs |
| WebCrypto SHA-256  |    19.4 µs |    20.2 µs |    21.3 µs |     27.3 µs |      527 µs |

## Chromium

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **125 ns** | **1.1 µs** | **2.5 µs** | **9.4 µs** | **567 µs** |
| @noble/hashes      |     146 ns |     1.2 µs |     5.8 µs |    20.3 µs |    1250 µs |
| blake3-wasm        |     249 ns |     1.2 µs |     4.5 µs |    17.2 µs |    1100 µs |
| blake3-wasm-rs     |     199 ns |     1.8 µs |     2.5 µs |     8.9 µs |     556 µs |
| blake3-jit         |     143 ns |     1.1 µs |     3.0 µs |    11.6 µs |     743 µs |
| hash-wasm          |     200 ns |     1.2 µs |     4.4 µs |    17.2 µs |    1100 µs |
| WebCrypto SHA-256  |     2.1 µs |     2.4 µs |     3.8 µs |     9.5 µs |     850 µs |

## workerd

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **135 ns** | **1.2 µs** | **2.7 µs** | **9.7 µs** | **589 µs** |
| @noble/hashes      |     148 ns |     1.2 µs |     5.7 µs |    20.6 µs |    1267 µs |
| blake3-wasm        |     275 ns |     1.3 µs |     4.6 µs |    17.6 µs |    1119 µs |
| blake3-wasm-rs     |     206 ns |     1.8 µs |     2.5 µs |     9.0 µs |     568 µs |
| blake3-jit         |     145 ns |     1.1 µs |    22.5 µs |    35.3 µs |    1165 µs |
| WebCrypto SHA-256  |     1.3 µs |     1.8 µs |     3.2 µs |     8.9 µs |     482 µs |

## Across languages

Native code, next to `@lukeed/blake3` in Node.

| Library                   |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------------- | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3 — Node** | **131 ns** | **1.1 µs** | **2.5 µs** | **9.3 µs** | **564 µs** |
| Blood std — Blood         |      76 ns |     1.5 µs |     2.0 µs |     4.1 µs |     246 µs |
| std.crypto — Zig          |     125 ns |     1.6 µs |     1.7 µs |     2.4 µs |     127 µs |
| blake3 (official) — Rust  |      62 ns |     1.2 µs |     1.4 µs |     1.7 µs |    95.7 µs |
| zeebo/blake3 — Go         |      62 ns |     1.3 µs |     1.7 µs |     3.4 µs |     176 µs |
