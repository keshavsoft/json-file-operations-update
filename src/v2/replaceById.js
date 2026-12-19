import { readRows, writeRows } from "./file.js";
export default async function replaceById(filePath, id, replacement) {
  if (!replacement || typeof replacement !== "object" || Array.isArray(replacement)) throw new TypeError("replacement must be an object");
  const rows = await readRows(filePath);
  const rowIndex = rows.findIndex((row) => row.id === id);
  if (rowIndex < 0) return null;
  const replacedRow = { ...replacement, id };
  rows[rowIndex] = replacedRow;
  await writeRows(filePath, rows);
  return replacedRow;
}