import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export async function readRows(filePath) {
  try {
    const parsed = JSON.parse(await readFile(filePath, "utf8"));
    if (!Array.isArray(parsed)) throw new TypeError(`Expected a JSON array in ${filePath}`);
    return parsed;
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

export async function writeRows(filePath, rows) {
  if (!Array.isArray(rows)) throw new TypeError("rows must be an array");
  await mkdir(path.dirname(path.resolve(filePath)), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(rows, null, 2)}\n`, "utf8");
  return rows;
}
