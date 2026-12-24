type Exports = {
  memory: WebAssembly.Memory;
  blood_alloc(size: number, align: number): number;
  start(
    state: number,
    words: number,
    key: number,
    length: number,
    flags: number,
  ): void;
  update(
    state: number,
    words: number,
    block: number,
    size: number,
    input: number,
    length: number,
    more: number,
  ): void;
  finish(
    state: number,
    words: number,
    block: number,
    size: number,
    output: number,
    length: number,
    from: number,
  ): void;
  small(input: number, length: number, output: number, size: number): void;
};

export type Bytes = Uint8Array<ArrayBuffer>;

export type Mode = { key?: Uint8Array; flags: number };

export type Owner = { save(state: Bytes): void };

const WORDS = 456;
const BLOCK = 64;
const CHUNK = 1024;
const STATE = WORDS * 4 + BLOCK;
const BUFFER = 64 * 1024;

/**
 * One Wasm instance with fixed buffers, so its memory never grows. It works on
 * one state at a time, and gives the state back to its owner when another hash
 * needs the space.
 */
export class Core {
  #wasm: Exports;
  #memory: Uint8Array<ArrayBuffer>;
  #owner: Owner | undefined;
  #state: number;
  #block: number;
  #key: number;
  #output: number;
  #buffer: number;

  constructor(module: WebAssembly.Module) {
    let instance = new WebAssembly.Instance(module);
    this.#wasm = instance.exports as Exports;
    this.#state = this.#wasm.blood_alloc(STATE + 32 + BLOCK + BUFFER, 16) >>> 0;
    if (!this.#state) throw new RangeError("Out of WebAssembly memory");
    this.#block = this.#state + WORDS * 4;
    this.#key = this.#state + STATE;
    this.#output = this.#key + 32;
    this.#buffer = this.#output + BLOCK;
    this.#memory = new Uint8Array(this.#wasm.memory.buffer as ArrayBuffer);
  }

  /** Make `owner` the one whose state is in memory. True if it already was. */
  claim(owner?: Owner): boolean {
    if (owner && owner === this.#owner) return true;
    this.#owner?.save(this.#memory.slice(this.#state, this.#state + STATE));
    this.#owner = owner;
    return false;
  }

  restore(state: Bytes) {
    this.#memory.set(state, this.#state);
  }

  start({ key, flags }: Mode) {
    if (key) this.#memory.set(key, this.#key);
    let length = key ? 32 : 0;
    this.#wasm.start(this.#state, WORDS, this.#key, length, flags);
  }

  update(data: Uint8Array) {
    for (let at = 0; at < data.length; at += BUFFER) {
      let part =
        at || data.length > BUFFER ? data.subarray(at, at + BUFFER) : data;
      this.#memory.set(part, this.#buffer);
      this.#wasm.update(
        this.#state,
        WORDS,
        this.#block,
        BLOCK,
        this.#buffer,
        part.length,
        +(at + BUFFER < data.length),
      );
    }
  }

  finish(length: number): Bytes {
    if (length <= BUFFER) return this.#read(length, 0);
    let output = new Uint8Array(length);
    for (let at = 0; at < length; at += BUFFER)
      output.set(this.#read(Math.min(BUFFER, length - at), at / BLOCK), at);
    return output;
  }

  /** A plain hash that needs no state. Undefined if the data is too large. */
  small(data: Uint8Array, length: number): Bytes | undefined {
    if (data.length > CHUNK || length > BLOCK) return;
    this.#memory.set(data, this.#buffer);
    this.#wasm.small(this.#buffer, data.length, this.#output, length);
    return this.#memory.slice(this.#output, this.#output + length);
  }

  #read(length: number, from: number): Bytes {
    this.#wasm.finish(
      this.#state,
      WORDS,
      this.#block,
      BLOCK,
      this.#buffer,
      length,
      from,
    );
    return this.#memory.slice(this.#buffer, this.#buffer + length);
  }
}
