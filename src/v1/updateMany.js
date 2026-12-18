import { readRows, writeRows } from "./file.js";
export default async function updateMany(filePath, updates) {
  if (!Array.isArray(updates)) throw new TypeError("updates must be an array of { id, changes }");
  const rows = await readRows(filePath); const changed = [];
  for (const { id, changes } of updates) { const index = rows.findIndex(row => row.id === id); if (index < 0) continue; rows[index] = { ...rows[index], ...changes, id: rows[index].id }; changed.push(rows[index]); }
  await writeRows(filePath, rows); return changed;
}
