export default async () => {
  let response = await fetch(new URL("./blake3.wasm", import.meta.url));
  if (!response.ok)
    throw new Error(`Cannot load blake3.wasm: ${response.status}`);
  return WebAssembly.compile(await response.arrayBuffer());
};
