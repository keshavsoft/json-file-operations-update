import { readRows, writeRows } from "./file.js";
export default async function updateWithTimeStamp(filePath, id, changes) {
  if (!changes || typeof changes !== "object" || Array.isArray(changes)) throw new TypeError("changes must be an object");
  const rows = await readRows(filePath);
  const rowIndex = rows.findIndex((row) => row.id === id);
  if (rowIndex < 0) return null;
  const updatedRow = { ...rows[rowIndex], ...changes, id: rows[rowIndex].id, updatedAt: new Date().toISOString() };
  rows[rowIndex] = updatedRow;
  await writeRows(filePath, rows);
  return updatedRow;
}