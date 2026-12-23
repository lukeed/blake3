# blake3

Fast [BLAKE3](https://github.com/BLAKE3-team/BLAKE3) hashing in WebAssembly. It runs the same in browsers, Workers, Node, Bun & Deno. No dependencies, ESM only.

It's written in [Blood](https://github.com/anomalyco/blood), and passes the official test vectors.

> **Heads up:** Blood is pre-alpha and nobody has audited this code, so treat it as experimental.

## Install

```sh
bun add @lukeed/blake3
```

## Usage

```ts
import { Blake3 } from "@lukeed/blake3";

let blake3 = await Blake3.init();

let digest = blake3.hash(new TextEncoder().encode("hello"));
digest.toHex(); // "ea8f163db38682925e4491c5e58d4bb3506ef8c14eb78a86e908c5624a67200f"
```

Only `init` is async. Create one instance and reuse it.

### Loading WebAssembly

`init` finds the `.wasm` file for you:

- Workers use `import source`, the [new standard way](https://github.com/tc39/proposal-source-phase-imports).
- Node & Deno use it too, and read the file from disk if they're too old for it.
- Bun reads the file from disk.
- Browsers fetch it.

If that doesn't suit your setup, pass a compiled module instead. With `import source`:

```ts
import source wasm from "@lukeed/blake3/blake3.wasm";

let blake3 = new Blake3(wasm);
```

In a browser, when you serve the file yourself:

```ts
let blake3 = new Blake3(
  await WebAssembly.compileStreaming(fetch("/blake3.wasm")),
);
```

## API

### `Blake3.init()` or `new Blake3(wasm)`

- `hash(data, length?)` is the plain hash.
- `keyed(key, data, length?)` needs a 32-byte key. Use it to authenticate a message.
- `derive(context, material, length?)` makes a new key from other key material. The context is a string that's unique to your app & purpose. Don't use it for passwords.
- `hasher(options?)` hashes data that arrives in parts. Pass `{ key }` or `{ context }` for the other two modes.

All of them take & return a `Uint8Array`. The default `length` is 32 bytes, and it can be any size.

### `Hasher`

```ts
let hasher = blake3.hasher();
for await (let chunk of stream) hasher.update(chunk);
let digest = hasher.finish();
```

- `update(data)` adds data.
- `finish(length?)` returns the hash so far. You can keep adding after it.
- `clone()` makes a second hasher that continues from here.
- `reset()` starts again, with the same key or context.

Use as many hashers as you like. There's nothing to free.

## Limits

- It uses one thread.
- Keys stay in WebAssembly memory after a call. They aren't wiped.
- Compare secret hashes with a constant-time function, e.g. `timingSafeEqual` in Node.
- Your runtime must support WebAssembly SIMD.

## Build

Use [Blood](https://github.com/anomalyco/blood) 0.0.19, Clang 16+, Rust 1.100 (for its `wasm-ld`), Binaryen 133 & Bun.

```sh
bun install
bun run build
bun run typecheck
bun run test
```

## License

MIT © [Luke Edwards](https://lukeed.com)
