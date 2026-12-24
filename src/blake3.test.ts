import { expect, test } from "bun:test";
import { blake3 as noble } from "@noble/hashes/blake3.js";

import { Blake3 } from "../dist/blake3.js";
import vectors from "./vectors.json";

let blake3 = await Blake3.init();
let encoder = new TextEncoder();
let key = encoder.encode(vectors.key);
let context = vectors.context_string;

for (let { input_len: size, ...want } of vectors.cases) {
  test(`official vectors: ${size} bytes`, () => {
    let data = input(size);
    let length = want.hash.length / 2;
    expect(blake3.hash(data, length).toHex()).toBe(want.hash);
    expect(blake3.hash(data).toHex()).toBe(want.hash.slice(0, 64));
    expect(blake3.keyed(key, data, length).toHex()).toBe(want.keyed_hash);
    expect(blake3.derive(context, data, length).toHex()).toBe(want.derive_key);
  });
}

test("every size near a boundary", () => {
  let data = input(140_000);
  for (let chunks of [
    0, 1, 2, 3, 4, 5, 8, 9, 15, 16, 17, 20, 32, 33, 48, 64, 65, 128, 129,
  ])
    for (let extra of [-65, -64, -63, -1, 0, 1, 63, 64, 65]) {
      let part = data.subarray(0, Math.max(0, chunks * 1024 + extra));
      expect(blake3.hash(part).toHex()).toBe(noble(part).toHex());
    }
});

test("parts of any size", () => {
  let data = input(300_000);
  let next = seeded(1);
  for (let round = 0; round < 200; round++) {
    let size = next(round % 10 ? 30_000 : data.length);
    let most = [3, 64, 100, 1024, 5000, 70_000][next(6)];
    let hasher = blake3.hasher();
    for (let at = 0; at < size;) {
      let end = Math.min(size, at + next(most + 1));
      hasher.update(data.subarray(at, end));
      at = end;
    }
    let want = noble(data.subarray(0, size)).toHex();
    expect(hasher.finish().toHex()).toBe(want);
  }
});

test("hashers take turns", () => {
  let data = input(50_000);
  let hashers = [
    blake3.hasher(),
    blake3.hasher({ key }),
    blake3.hasher({ context }),
  ];
  for (let at = 0; at < data.length; at += 777) {
    for (let hasher of hashers) hasher.update(data.subarray(at, at + 777));
    blake3.hash(data);
  }
  expect(hashers.map((hasher) => hasher.finish().toHex())).toEqual([
    blake3.hash(data).toHex(),
    blake3.keyed(key, data).toHex(),
    blake3.derive(context, data).toHex(),
  ]);
});

test("finish leaves the hasher usable", () => {
  let data = input(5000);
  let hasher = blake3.hasher().update(data.subarray(0, 3000));
  expect(hasher.finish()).toEqual(blake3.hash(data.subarray(0, 3000)));
  expect(hasher.finish()).toEqual(blake3.hash(data.subarray(0, 3000)));
  expect(hasher.update(data.subarray(3000)).finish()).toEqual(
    blake3.hash(data),
  );
});

test("clone & reset", () => {
  let data = input(9000);
  let first = blake3.hasher({ key }).update(data.subarray(0, 4000));
  let second = first.clone().update(data.subarray(4000));
  expect(first.finish()).toEqual(blake3.keyed(key, data.subarray(0, 4000)));
  expect(second.finish()).toEqual(blake3.keyed(key, data));
  expect(first.reset().update(data).finish()).toEqual(second.finish());
  expect(blake3.hasher().clone().finish()).toEqual(
    blake3.hash(new Uint8Array()),
  );
});

test("long output", () => {
  let data = input(3000);
  let long = blake3.hash(data, 200_001);
  expect(long.toHex()).toBe(noble(data, { dkLen: 200_001 }).toHex());
  expect(blake3.hash(data, 0).length).toBe(0);
});

test("the key is copied", () => {
  let mine = key.slice();
  let hasher = blake3.hasher({ key: mine });
  mine.fill(0);
  expect(hasher.finish()).toEqual(blake3.keyed(key, new Uint8Array()));
});

test("rejects bad options", () => {
  let data = input(10);
  expect(() => blake3.keyed(data, data)).toThrow(RangeError);
  expect(() => blake3.hasher({ key, context })).toThrow(TypeError);
  for (let length of [-1, 1.5, NaN, 2 ** 32])
    expect(() => blake3.hash(data, length)).toThrow(RangeError);
});

test("works on a view into a larger buffer", () => {
  let data = input(4096);
  expect(blake3.hash(data.subarray(100, 200))).toEqual(
    blake3.hash(data.slice(100, 200)),
  );
});

function input(size: number) {
  return Uint8Array.from({ length: size }, (_, n) => n % 251);
}

function seeded(seed: number) {
  let state = seed + 0x9e3779b9;
  return (max: number) => {
    state = Math.imul(state ^ (state >>> 15), 0x2c1b3c6d);
    state = Math.imul(state ^ (state >>> 12), 0x297a2d39) + 0x6d2b79f5;
    return ((state ^ (state >>> 15)) >>> 0) % max;
  };
}
