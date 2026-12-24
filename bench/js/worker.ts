import rust from "./blake3-wasm.wasm";
import rs from "./blake3-wasm-rs.wasm";
import blake3 from "./blake3.wasm";
import { run } from "./suite";

export default {
  async fetch(request: Request) {
    let origin = new URL(request.url).searchParams.get("origin");
    let response = await fetch(`${origin}/data.bin`);
    let data = new Uint8Array(await response.arrayBuffer());
    // A Worker's own clock only moves on I/O.
    let now = async () => Number(await (await fetch(`${origin}/clock`)).text());
    return Response.json(await run({ data, blake3, rust, rs, now }));
  },
};
