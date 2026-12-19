import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import * as operations from "../../src/index.js";

const testRoot = await mkdtemp(path.join(os.tmpdir(), "update-v3-"));
const filePath = path.join(testRoot, "sample.json");

async function show(label, value) {
  console.log(`\n--- ${label} ---`);
  console.log(value);
}

try {
  await writeFile(filePath, JSON.stringify([
    { id: 1, name: "Alpha", group: "A" },
    { id: 2, name: "Beta", group: "B" },
    { id: 3, name: "Gamma", group: "A" }
  ], null, 2));

  console.log("V3 exports:", Object.keys(operations));
  await show("updateById", await operations.updateById(filePath, 1, { name: "Alpha Updated" }));
  await show("replaceById", await operations.replaceById(filePath, 2, { name: "Beta Replaced" }));
  await show("mergeById", await operations.mergeById(filePath, 3, { note: "Merged" }));
  await show("updateMany", await operations.updateMany(filePath, [{ id: 1, changes: { active: true } }, { id: 2, changes: { active: true } }]));
  await show("updateWithTimeStamp", await operations.updateWithTimeStamp(filePath, 3, { status: "checked" }));
  const finalContent = await readFile(filePath, "utf8");
  await show("Final JSON file content", JSON.parse(finalContent));
} finally {
  await rm(testRoot, { recursive: true, force: true });
}
