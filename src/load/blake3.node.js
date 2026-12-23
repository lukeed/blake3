/** Node 22 and older cannot parse `import source`. */
export default async () => {
  let { default: load } = await import("./blake3.source.js").catch(
    () => import("./blake3.file.js"),
  );
  return load();
};
