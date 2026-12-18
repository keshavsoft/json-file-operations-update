import { readRows, writeRows } from "./file.js";
export default async function updateWithTimeStamp(filePath, id, changes) {
  if (!changes || typeof changes !== "object" || Array.isArray(changes)) throw new TypeError("changes must be an object");
  const rows = await readRows(filePath); const index = rows.findIndex(row => row.id === id); if (index < 0) return null;
  rows[index] = { ...rows[index], ...changes, id: rows[index].id, updatedAt: new Date().toISOString() }; await writeRows(filePath, rows); return rows[index];
}
