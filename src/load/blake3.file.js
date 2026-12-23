import { readFile } from "node:fs/promises";

export default async () =>
  WebAssembly.compile(
    await readFile(new URL("./blake3.wasm", import.meta.url)),
  );
