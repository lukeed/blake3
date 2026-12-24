using Workerd = import "/workerd/workerd.capnp";

const config :Workerd.Config = (
  services = [
    (name = "bench", worker = (
      modules = [
        (name = "worker", esModule = embed "../out/js/worker.js"),
        (name = "./blake3.wasm", wasm = embed "../out/js/blake3.wasm"),
        (name = "./blake3-wasm.wasm", wasm = embed "../out/js/blake3-wasm.wasm"),
        (name = "./blake3-wasm-rs.wasm", wasm = embed "../out/js/blake3-wasm-rs.wasm"),
      ],
      compatibilityDate = "2026-06-01",
      globalOutbound = "local",
    )),
    (name = "local", network = (allow = ["private", "local"])),
  ],
  sockets = [(name = "http", address = "127.0.0.1:0", http = (), service = "bench")],
);
