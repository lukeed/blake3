import { readFile } from "node:fs/promises";

import { run } from "./suite";
import { wasm } from "./wasm";

let read = async (path: string) =>
  new Uint8Array(await readFile(new URL(path, import.meta.url)));
let compile = async (name: string) =>
  WebAssembly.compile(await read(`./${name}.wasm`));

let rows = await run({
  data: await read("../data.bin"),
  blake3: await compile("blake3"),
  rust: await compile("blake3-wasm"),
  rs: await compile("blake3-wasm-rs"),
  extra: await wasm(),
});
console.log(JSON.stringify(rows));
