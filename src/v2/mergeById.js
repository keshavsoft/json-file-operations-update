import { readRows, writeRows } from "./file.js";
export default async function mergeById(filePath, id, changes) {
  if (!changes || typeof changes !== "object" || Array.isArray(changes)) throw new TypeError("changes must be an object");
  const rows = await readRows(filePath);
  const rowIndex = rows.findIndex((row) => row.id === id);
  if (rowIndex < 0) return null;
  const mergedRow = { ...rows[rowIndex], ...changes, id: rows[rowIndex].id };
  rows[rowIndex] = mergedRow;
  await writeRows(filePath, rows);
  return mergedRow;
}