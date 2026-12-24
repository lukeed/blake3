import { blake3 as noble } from "@noble/hashes/blake3.js";
import * as jit from "blake3-jit";
import start, * as rust from "blake3-wasm/dist/wasm/web/blake3_js.js";
import load, * as rs from "blake3-wasm-rs";

import { Blake3 } from "../../dist/blake3.js";

export type Data = Uint8Array<ArrayBuffer>;

export type Row = {
  library: string;
  task: string;
  ns: number;
  /** The last hash, so that every program can be checked against the others. */
  digest: string;
};

export type Hash = (data: Data) => Uint8Array | Promise<Uint8Array>;

export type Input = {
  data: Data;
  blake3: WebAssembly.Module;
  rust: WebAssembly.Module;
  rs: WebAssembly.Module;
  extra?: Record<string, Hash>;
  now?: () => Promise<number>;
};

const TASKS = {
  "64 B": 64,
  "1 KB": 1024,
  "4 KB": 4096,
  "16 KB": 16384,
  "1 MB": 1048576,
};

/** Times every library over the same slices. */
export async function run(input: Input): Promise<Row[]> {
  let { data, extra, now = async () => performance.now() } = input;
  let blake3 = new Blake3(input.blake3);
  await start(input.rust);
  await load({ module_or_path: input.rs });
  let libraries: Record<string, Hash> = {
    "@lukeed/blake3": (data) => blake3.hash(data),
    "@noble/hashes": (data) => noble(data),
    "blake3-wasm": (data) => {
      let output = new Uint8Array(32);
      rust.hash(data, output);
      return output;
    },
    "blake3-wasm-rs": (data) => rs.hash(data),
    "blake3-jit": (data) => jit.hash(data),
    ...extra,
    "WebCrypto SHA-256": async (data) =>
      new Uint8Array(await crypto.subtle.digest("SHA-256", data)),
  };
  let rows: Row[] = [];
  for (let [library, hash] of Object.entries(libraries)) {
    for (let [task, size] of Object.entries(TASKS)) {
      let count = Math.min(4096, data.length / size);
      let slices = Array.from({ length: count }, (_, n) =>
        data.slice(n * size, (n + 1) * size),
      );
      let ms = await time(now, async () => {
        for (let slice of slices) {
          let output = hash(slice);
          if (output instanceof Promise) await output;
        }
      });
      let digest = hex(await hash(slices[count - 1]));
      rows.push({ library, task, ns: (ms * 1e6) / count, digest });
    }
  }
  return rows;
}

/**
 * The median of at least 7 samples and 400 ms, after a 200 ms warm-up. Each
 * sample takes about 5 ms, because a browser's clock is only good to 0.1 ms.
 */
async function time(now: () => Promise<number>, call: () => Promise<void>) {
  let start = await now();
  let calls = 0;
  let warm = 0;
  while (warm < 200) {
    await call();
    calls++;
    warm = (await now()) - start;
  }
  let repeat = Math.ceil((calls * 5) / warm);
  let samples: number[] = [];
  let total = 0;
  while (samples.length < 7 || total < 400) {
    let from = await now();
    for (let n = 0; n < repeat; n++) await call();
    let ms = (await now()) - from;
    total += ms;
    samples.push(ms / repeat);
  }
  return samples.sort((a, b) => a - b)[samples.length >> 1];
}

function hex(data: Uint8Array) {
  return Array.from(data, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}
