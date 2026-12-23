declare module "#blake3" {
  export default function load():
    WebAssembly.Module | Promise<WebAssembly.Module>;
}
