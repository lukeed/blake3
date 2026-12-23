# Results

Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.

- AMD EPYC 9V45 96-Core Processor, 8 CPUs, linux x64
- Load average: 1.4 at the start, 1.6 at the end
- Node 26.15.1, Bun 1.4.4, workerd 2026-07-01, Go 1.27.5, Rust 1.100.0, Zig 0.17.1, Blood 0.0.19, Chromium 153.0.8010.12

Times are medians for one hash, and lower is better.

## Node

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **121 ns** | **1.1 µs** | **2.6 µs** | **9.7 µs** | **595 µs** |
| @noble/hashes      |     154 ns |     1.1 µs |     5.4 µs |    19.3 µs |    1177 µs |
| blake3-wasm        |     274 ns |     1.2 µs |     4.2 µs |    16.2 µs |    1034 µs |
| blake3-jit         |     150 ns |     1.1 µs |     3.0 µs |    11.5 µs |     721 µs |
| hash-wasm          |     191 ns |     1.1 µs |     4.2 µs |    16.4 µs |    1048 µs |
| WebCrypto SHA-256  |    18.0 µs |    18.2 µs |    19.7 µs |    25.3 µs |     522 µs |

## Bun

| Library            |       64 B |       1 KB |       4 KB |       16 KB |        1 MB |
| ------------------ | ---------: | ---------: | ---------: | ----------: | ----------: |
| **@lukeed/blake3** | **140 ns** | **1.5 µs** | **8.9 µs** | **35.0 µs** | **2226 µs** |
| @noble/hashes      |     105 ns |     1.1 µs |     5.2 µs |     19.3 µs |     1198 µs |
| blake3-wasm        |     299 ns |     1.8 µs |     6.4 µs |     24.9 µs |     1575 µs |
| blake3-jit         |     232 ns |     1.8 µs |     7.6 µs |     30.3 µs |     1931 µs |
| hash-wasm          |     275 ns |     1.7 µs |     6.4 µs |     25.1 µs |     1597 µs |
| WebCrypto SHA-256  |    19.2 µs |    19.9 µs |    21.3 µs |     27.1 µs |      517 µs |

## Chromium

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **125 ns** | **1.1 µs** | **2.6 µs** | **9.8 µs** | **589 µs** |
| @noble/hashes      |     146 ns |     1.2 µs |     5.7 µs |    20.3 µs |    1250 µs |
| blake3-wasm        |     259 ns |     1.2 µs |     4.4 µs |    16.9 µs |    1100 µs |
| blake3-jit         |     125 ns |     1.1 µs |     3.0 µs |    11.6 µs |     729 µs |
| hash-wasm          |     199 ns |     1.1 µs |     4.4 µs |    17.2 µs |    1100 µs |
| WebCrypto SHA-256  |     2.0 µs |     2.3 µs |     3.8 µs |     9.5 µs |     850 µs |

## workerd

| Library            |       64 B |       1 KB |       4 KB |       16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ----------: | ---------: |
| **@lukeed/blake3** | **135 ns** | **1.2 µs** | **2.7 µs** | **10.2 µs** | **610 µs** |
| @noble/hashes      |     146 ns |     1.2 µs |     5.7 µs |     20.6 µs |    1271 µs |
| blake3-wasm        |     271 ns |     1.3 µs |     4.6 µs |     17.6 µs |    1119 µs |
| blake3-jit         |     131 ns |     1.1 µs |    21.2 µs |     35.1 µs |    1161 µs |
| WebCrypto SHA-256  |     1.3 µs |     1.8 µs |     3.2 µs |      8.8 µs |     481 µs |

## Across languages

Native code, next to `@lukeed/blake3` in Node.

| Library                   |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------------- | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3 — Node** | **121 ns** | **1.1 µs** | **2.6 µs** | **9.7 µs** | **595 µs** |
| Blood std — Blood         |      75 ns |     1.5 µs |     2.0 µs |     4.1 µs |     244 µs |
| std.crypto — Zig          |     124 ns |     1.6 µs |     1.7 µs |     2.4 µs |     127 µs |
| blake3 (official) — Rust  |      62 ns |     1.2 µs |     1.3 µs |     1.7 µs |    94.8 µs |
| zeebo/blake3 — Go         |      62 ns |     1.2 µs |     1.8 µs |     3.4 µs |     176 µs |
