# Benchmarks

How fast is `@lukeed/blake3` next to other JavaScript libraries, and next to native code? The numbers are in [results.md](results.md).

## Run it

You need everything from the [main readme](../readme.md#build), plus Go, Rust, Zig, Node & a C compiler.

```sh
bun install
bun run build
bunx playwright-core install chromium-headless-shell
cd bench
bun run all
```

Or one step at a time:

```sh
bun run data    # write the input to out/data.bin
bun run build   # compile every program
bun run start   # run them one by one, write out/results.json
bun run report  # write results.md
```

`bun run start Node Rust` runs only those. The report needs all of them.

## What's measured

One plain hash with a 32-byte output, for inputs of 64 B, 1 KB, 4 KB, 16 KB & 1 MB. The input is 1 MB of JavaScript from one pinned npm package, cut into slices.

## How

- Every program hashes the same slices, and the runner checks that they all get the same hash.
- A time covers one pass over up to 4096 slices, divided by the count. It's the median of at least 7 passes and 400 ms, after a 200 ms warm-up. In JavaScript, each sample repeats the pass for about 5 ms, because browser clocks are coarse.
- That happens three times for each program, in turn. The lowest median wins.
- Programs run one at a time, on one thread.

## What's compared

- **JavaScript:** [@noble/hashes](https://github.com/paulmillr/noble-hashes), [blake3-wasm](https://github.com/connor4312/blake3), [blake3-wasm-rs](https://github.com/UneBaguette/blake3.wasm), [blake3-jit](https://www.npmjs.com/package/blake3-jit) & [hash-wasm](https://github.com/Daninet/hash-wasm).
- **WebCrypto SHA-256** is a different hash. It's there because it's the built-in choice.
- **Blood:** the BLAKE3 in Blood's standard library, compiled to native code.
- **Rust:** the [official crate](https://github.com/BLAKE3-team/BLAKE3), with its assembly.
- **Go:** [zeebo/blake3](https://github.com/zeebo/blake3).
- **Zig:** the standard library.

## Read it with care

- `blake3-wasm` is 2.1.5, because 3.0.0 is what the `blake3` package needs and that doesn't install.
- `hash-wasm` compiles its WebAssembly from bytes, which Workers don't allow. So it's not in the `workerd` table.
- WebCrypto is async, which costs a lot for small inputs.
- Native code can use AVX-512 on this machine. WebAssembly only has 128-bit SIMD.
- A Worker's clock only moves on I/O, so each `workerd` sample includes one local request.
