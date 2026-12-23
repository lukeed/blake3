import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");

/** From one pinned npm package, so every checkout has the same bytes. */
let file = Bun.file(
  join(ROOT, "node_modules/playwright-core/lib/coreBundle.js"),
);
let bytes = await file.bytes();
await Bun.write(join(ROOT, "out/data.bin"), bytes.subarray(0, 1024 * 1024));
