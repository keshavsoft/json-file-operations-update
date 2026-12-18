import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { updateById } from "../../../src/index.js";
import { readRows } from "../../../src/v1/file.js";

test("updateById V1", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "ks-json-update-"));
  const file = path.join(directory, "data.json");
  const fixture = new URL("./input/json/sample.json", import.meta.url);
  await writeFile(file, await readFile(fixture));
  try {
    const result = await updateById(file, 1, { name: "Changed" }); assert.equal(result.name, "Changed"); assert.equal(result.id, 1);
    const persisted = await readRows(file); assert.equal(persisted.length, 2); assert.equal(persisted[0].id, 1);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
