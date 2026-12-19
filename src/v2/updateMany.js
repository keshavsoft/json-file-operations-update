import { readRows, writeRows } from "./file.js";
export default async function updateMany(filePath, updates) {
  if (!Array.isArray(updates)) throw new TypeError("updates must be an array of { id, changes }");
  const rows = await readRows(filePath);
  const updatedRows = [];
  for (const update of updates) {
    if (!update || !update.changes || typeof update.changes !== "object" || Array.isArray(update.changes)) {
      throw new TypeError("each update must contain an id and changes object");
    }
    const rowIndex = rows.findIndex((row) => row.id === update.id);
    if (rowIndex < 0) continue;
    const updatedRow = { ...rows[rowIndex], ...update.changes, id: rows[rowIndex].id };
    rows[rowIndex] = updatedRow;
    updatedRows.push(updatedRow);
  }
  await writeRows(filePath, rows);
  return updatedRows;
}