import { run } from "./suite";
import { wasm } from "./wasm";

let load = (name: string) =>
  WebAssembly.compileStreaming(fetch(`/js/${name}.wasm`));

export const rows = await run({
  data: new Uint8Array(await (await fetch("/data.bin")).arrayBuffer()),
  blake3: await load("blake3"),
  rust: await load("blake3-wasm"),
  rs: await load("blake3-wasm-rs"),
  extra: await wasm(),
});
