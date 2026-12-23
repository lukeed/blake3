# Results

Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.

- AMD EPYC 9V45 96-Core Processor, 8 CPUs, linux x64
- Load average: 1.3 at the start, 1.4 at the end
- Node 26.15.1, Bun 1.4.4, workerd 2026-07-01, Go 1.27.5, Rust 1.100.0, Zig 0.17.1, Blood 0.0.19, Chromium 153.0.8010.12

Times are medians for one hash, and lower is better.

## Node

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **118 ns** | **1.0 µs** | **2.6 µs** | **9.8 µs** | **595 µs** |
| @noble/hashes      |     151 ns |     1.1 µs |     5.4 µs |    19.3 µs |    1176 µs |
| blake3-wasm        |     253 ns |     1.1 µs |     4.2 µs |    16.2 µs |    1031 µs |
| blake3-jit         |     123 ns |     1.1 µs |     3.0 µs |    11.6 µs |     728 µs |
| hash-wasm          |     190 ns |     1.1 µs |     4.1 µs |    16.4 µs |    1055 µs |
| WebCrypto SHA-256  |    17.1 µs |    18.1 µs |    19.6 µs |    25.9 µs |     524 µs |

## Bun

| Library            |       64 B |       1 KB |       4 KB |       16 KB |        1 MB |
| ------------------ | ---------: | ---------: | ---------: | ----------: | ----------: |
| **@lukeed/blake3** | **140 ns** | **1.5 µs** | **8.8 µs** | **34.6 µs** | **2220 µs** |
| @noble/hashes      |     110 ns |     1.1 µs |     5.2 µs |     19.3 µs |     1198 µs |
| blake3-wasm        |     300 ns |     1.7 µs |     6.4 µs |     24.6 µs |     1575 µs |
| blake3-jit         |     224 ns |     1.8 µs |     7.6 µs |     30.2 µs |     1928 µs |
| hash-wasm          |     273 ns |     1.7 µs |     6.4 µs |     25.0 µs |     1601 µs |
| WebCrypto SHA-256  |    18.9 µs |    20.0 µs |    21.1 µs |     26.7 µs |      520 µs |

## Chromium

| Library            |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3** | **122 ns** | **1.1 µs** | **2.7 µs** | **9.4 µs** | **600 µs** |
| @noble/hashes      |     146 ns |     1.2 µs |     5.9 µs |    20.3 µs |    1200 µs |
| blake3-wasm        |     269 ns |     1.3 µs |     4.3 µs |    17.2 µs |    1100 µs |
| blake3-jit         |     146 ns |     1.1 µs |     3.1 µs |    10.9 µs |     700 µs |
| hash-wasm          |     220 ns |     1.2 µs |     4.3 µs |    17.2 µs |    1100 µs |
| WebCrypto SHA-256  |     2.0 µs |     2.3 µs |     3.9 µs |     9.4 µs |     900 µs |

## workerd

| Library            |       64 B |       1 KB |       4 KB |       16 KB |       1 MB |
| ------------------ | ---------: | ---------: | ---------: | ----------: | ---------: |
| **@lukeed/blake3** | **148 ns** | **1.2 µs** | **3.0 µs** | **11.0 µs** | **661 µs** |
| @noble/hashes      |     158 ns |     1.2 µs |     5.9 µs |     21.1 µs |    1310 µs |
| blake3-wasm        |     281 ns |     1.3 µs |     4.8 µs |     18.2 µs |    1156 µs |
| blake3-jit         |     159 ns |     1.2 µs |    21.0 µs |     35.8 µs |    1227 µs |
| WebCrypto SHA-256  |     1.3 µs |     1.8 µs |     3.3 µs |      9.6 µs |     528 µs |

## Across languages

Native code, next to `@lukeed/blake3` in Node.

| Library                   |       64 B |       1 KB |       4 KB |      16 KB |       1 MB |
| ------------------------- | ---------: | ---------: | ---------: | ---------: | ---------: |
| **@lukeed/blake3 — Node** | **118 ns** | **1.0 µs** | **2.6 µs** | **9.8 µs** | **595 µs** |
| Blood std — Blood         |      75 ns |     1.5 µs |     2.0 µs |     4.1 µs |     245 µs |
| std.crypto — Zig          |     125 ns |     1.6 µs |     1.7 µs |     2.4 µs |     127 µs |
| blake3 (official) — Rust  |      62 ns |     1.2 µs |     1.4 µs |     1.7 µs |    94.8 µs |
| zeebo/blake3 — Go         |      62 ns |     1.2 µs |     1.7 µs |     3.4 µs |     176 µs |
