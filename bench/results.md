# Results

Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.

- AMD EPYC 9V45 96-Core Processor, 8 CPUs, linux x64
- Load average: 1.5 at the start, 1.3 at the end
- Node 26.15.1, Bun 1.5.0, workerd 2026-07-01, Go 1.27.5, Rust 1.100.0, Zig 0.17.1, Blood 0.0.19, Chromium 153.0.8010.12

Times are medians for one hash, and lower is better.

## Node

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **146 ns** | **987 ns** | **2.3 µs** | **8.1 µs** | **467 µs** |
| @noble/hashes      |     154 ns |     1.1 µs |     5.4 µs |    19.3 µs |    1198 µs |
| blake3-wasm        |     244 ns |     1.2 µs |     4.3 µs |    16.4 µs |    1037 µs |
| blake3-wasm-rs     |     190 ns |     1.7 µs |     2.4 µs |     8.9 µs |     554 µs |
| blake3-jit         |     147 ns |     1.1 µs |     3.1 µs |    11.8 µs |     741 µs |
| hash-wasm          |     199 ns |     1.1 µs |     4.2 µs |    16.4 µs |    1047 µs |
| WebCrypto SHA-256  |    18.6 µs |    18.7 µs |    19.7 µs |    25.8 µs |     522 µs |

## Bun

| Library            |       64 B |       1 KB |       4 KB |       16 KB |        1 MB |
| ------------------ | ---------: | ---------: | ---------: | ----------: | ----------: |
| **@lukeed/blake3** | **130 ns** | **1.5 µs** | **6.7 µs** | **27.0 µs** | **1724 µs** |
| @noble/hashes      |     114 ns |     1.1 µs |     5.1 µs |     18.9 µs |     1175 µs |
| blake3-wasm        |     226 ns |     1.7 µs |     6.4 µs |     24.7 µs |     1581 µs |
| blake3-wasm-rs     |     425 ns |     4.5 µs |     7.2 µs |     27.1 µs |     1701 µs |
| blake3-jit         |     209 ns |     1.8 µs |     7.7 µs |     30.4 µs |     1940 µs |
| hash-wasm          |     269 ns |     1.7 µs |     6.4 µs |     25.3 µs |     1608 µs |
| WebCrypto SHA-256  |    20.1 µs |    20.3 µs |    21.6 µs |     28.1 µs |      521 µs |

## Chromium

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **118 ns** | **1.0 µs** | **2.3 µs** | **8.1 µs** | **473 µs** |
| @noble/hashes      |     146 ns |     1.2 µs |     5.8 µs |    20.3 µs |    1250 µs |
| blake3-wasm        |     249 ns |     1.2 µs |     4.5 µs |    17.2 µs |    1100 µs |
| blake3-wasm-rs     |     192 ns |     1.7 µs |     2.4 µs |     8.9 µs |     556 µs |
| blake3-jit         |     125 ns |     1.1 µs |     3.0 µs |    11.6 µs |     743 µs |
| hash-wasm          |     208 ns |     1.2 µs |     4.4 µs |    17.2 µs |    1100 µs |
| WebCrypto SHA-256  |     2.0 µs |     2.3 µs |     3.8 µs |     9.4 µs |     850 µs |

## workerd

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **126 ns** | **1.1 µs** | **2.4 µs** | **8.4 µs** | **482 µs** |
| @noble/hashes      |     147 ns |     1.2 µs |     5.8 µs |    20.7 µs |    1267 µs |
| blake3-wasm        |     276 ns |     1.3 µs |     4.7 µs |    17.6 µs |    1120 µs |
| blake3-wasm-rs     |     212 ns |     1.8 µs |     2.5 µs |     9.0 µs |     565 µs |
| blake3-jit         |     144 ns |     1.1 µs |    21.7 µs |    35.5 µs |    1161 µs |
| WebCrypto SHA-256  |     1.3 µs |     1.8 µs |     3.2 µs |     8.9 µs |     482 µs |

## Across languages

Native code, next to `@lukeed/blake3` in Node.

| Library                   |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------------- | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3 — Node** | **146 ns** | **987 ns** | **2.3 µs** | **8.1 µs** | **467 µs** |
| Blood std — Blood         |      75 ns |     1.5 µs |     2.0 µs |     4.1 µs |     246 µs |
| std.crypto — Zig          |     125 ns |     1.6 µs |     1.7 µs |     2.4 µs |     127 µs |
| blake3 (official) — Rust  |      62 ns |     1.2 µs |     1.4 µs |     1.7 µs |    94.5 µs |
| zeebo/blake3 — Go         |      62 ns |     1.2 µs |     1.7 µs |     3.4 µs |     176 µs |
