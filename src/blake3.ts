import find from "#blake3";

import { Core } from "./core.js";

import type { Bytes, Mode, Owner } from "./core.js";

export type Options = {
  /** 32 secret bytes, for a keyed hash. */
  key?: Uint8Array;
  /** What the derived key is for. It must be unique to your app & purpose. */
  context?: string;
};

const KEYED = 16;
const CONTEXT = 32;
const MATERIAL = 64;
const MAX = 2 ** 32 - 1;

/**
 * Hashes data with BLAKE3.
 *
 * ```ts
 * import { Blake3 } from "@lukeed/blake3";
 *
 * let blake3 = await Blake3.init();
 * let digest = blake3.hash(data);
 * ```
 */
export class Blake3 {
  #core: Core;

  /** Use a module that you compiled yourself. Prefer `Blake3.init()`. */
  constructor(wasm: WebAssembly.Module) {
    this.#core = new Core(wasm);
  }

  /** Find and compile the package's own `blake3.wasm`. */
  static async init(): Promise<Blake3> {
    return new Blake3(await find());
  }

  /** Hash the data. The default output is 32 bytes. */
  hash(data: Uint8Array, length = 32): Bytes {
    check(length);
    return (
      this.#core.small(data, length) ?? this.#once({ flags: 0 }, data, length)
    );
  }

  /** Hash the data with a 32-byte secret key, e.g. to authenticate a message. */
  keyed(key: Uint8Array, data: Uint8Array, length = 32): Bytes {
    check(length);
    return this.#once(this.#mode({ key }), data, length);
  }

  /**
   * Derive a key from other key material. Don't use it for passwords.
   *
   * ```ts
   * let key = blake3.derive("my-app 2026-12-23 session tokens", secret);
   * ```
   */
  derive(context: string, material: Uint8Array, length = 32): Bytes {
    check(length);
    return this.#once(this.#mode({ context }), material, length);
  }

  /**
   * Hash data that arrives in parts.
   *
   * ```ts
   * let hasher = blake3.hasher();
   * for await (let chunk of stream) hasher.update(chunk);
   * let digest = hasher.finish();
   * ```
   */
  hasher(options: Options = {}): Hasher {
    return new Hasher(this.#core, this.#mode(options));
  }

  #once(mode: Mode, data: Uint8Array, length: number): Bytes {
    this.#core.claim();
    this.#core.start(mode);
    this.#core.update(data);
    return this.#core.finish(length);
  }

  #mode({ key, context }: Options): Mode {
    if (key && context !== undefined)
      throw new TypeError("Use a key or a context, not both");
    if (context !== undefined) {
      let bytes = new TextEncoder().encode(context);
      return {
        key: this.#once({ flags: CONTEXT }, bytes, 32),
        flags: MATERIAL,
      };
    }
    if (!key) return { flags: 0 };
    if (key.length !== 32) throw new RangeError("The key must be 32 bytes");
    return { key: key.slice(), flags: KEYED };
  }
}

/** A hash in progress. Get one from `blake3.hasher()`. */
export class Hasher {
  #core: Core;
  #mode: Mode;
  #state: Bytes | undefined;
  #owner: Owner = { save: (state) => void (this.#state = state) };

  /** @internal */
  constructor(core: Core, mode: Mode, state?: Bytes) {
    this.#core = core;
    this.#mode = mode;
    this.#state = state;
  }

  /** Add data. */
  update(data: Uint8Array): this {
    this.#load();
    this.#core.update(data);
    return this;
  }

  /** The hash of all data so far. You can still add more after it. */
  finish(length = 32): Bytes {
    check(length);
    this.#load();
    return this.#core.finish(length);
  }

  /** A second hasher that continues from here. */
  clone(): Hasher {
    this.#load();
    this.#core.claim();
    return new Hasher(this.#core, this.#mode, this.#state);
  }

  /** Start again, with the same key or context. */
  reset(): this {
    this.#core.claim(this.#owner);
    this.#core.start(this.#mode);
    return this;
  }

  #load() {
    if (this.#core.claim(this.#owner)) return;
    if (this.#state) this.#core.restore(this.#state);
    else this.#core.start(this.#mode);
  }
}

function check(length: number) {
  if (!Number.isInteger(length) || length < 0 || length > MAX)
    throw new RangeError(`Invalid length: ${length}`);
}
