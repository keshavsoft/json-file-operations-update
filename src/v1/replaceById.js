import { readRows, writeRows } from "./file.js";
export default async function replaceById(filePath, id, replacement) {
  if (!replacement || typeof replacement !== "object" || Array.isArray(replacement)) throw new TypeError("replacement must be an object");
  const rows = await readRows(filePath); const index = rows.findIndex(row => row.id === id); if (index < 0) return null;
  rows[index] = { ...replacement, id }; await writeRows(filePath, rows); return rows[index];
}
