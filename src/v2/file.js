import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export async function readRows(filePath) {
  try {
    const fileContent = await readFile(filePath, "utf8");
    const parsedData = JSON.parse(fileContent);

    if (!Array.isArray(parsedData)) {
      throw new TypeError(`Expected a JSON array in ${filePath}`);
    }

    return parsedData;
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

export async function writeRows(filePath, rows) {
  if (!Array.isArray(rows)) {
    throw new TypeError("rows must be an array");
  }

  const directoryPath = path.dirname(path.resolve(filePath));
  const fileContent = `${JSON.stringify(rows, null, 2)}\n`;

  await mkdir(directoryPath, { recursive: true });
  await writeFile(filePath, fileContent, "utf8");

  return rows;
}
