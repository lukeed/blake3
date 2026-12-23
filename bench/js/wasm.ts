import { createBLAKE3 } from "hash-wasm";

import type { Hash } from "./suite";

/** It compiles Wasm from bytes, which Workers don't allow. */
export async function wasm(): Promise<Record<string, Hash>> {
  let hasher = await createBLAKE3();
  return {
    "hash-wasm": (data) => hasher.init().update(data).digest("binary"),
  };
}
