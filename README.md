# json-file-operations-update

Version 3 of the update operations for JSON-array files in Node.js.

[![npm version](https://img.shields.io/npm/v/json-file-operations-update)](https://www.npmjs.com/package/json-file-operations-update) [![GitHub](https://img.shields.io/badge/GitHub-KeshavSoft-181717?logo=github)](https://github.com/keshavsoft/json-file-operations-update)

## Install

```bash
npm install json-file-operations-update
```

Requires Node.js 20 or newer.

## Import

```js
import { updateById, replaceById } from "json-file-operations-update";
```

The package root exports the V3 implementation. The explicit V3 entry is also available:

```js
import { updateById, replaceById } from "json-file-operations-update/v3";
```

## Example

```js
const updated = await updateById("./data/receipts.json", 101, { status: "paid" });
console.log("Updated row:", updated);
```

All operations work with a JSON file containing an array of objects. A missing file is treated as an empty array by the shared file helper. Invalid JSON and unexpected data shapes are surfaced as errors.

## Exports

- `updateById`
- `replaceById`
- `mergeById`
- `updateMany`
- `updateWithTimeStamp`

## Test

```bash
npm test
```

The V3 test runner uses readable `console.log` output and temporary JSON files; it does not use assertions.

## Documentation and links

- [Documentation](https://keshavsoft.github.io/json-file-operations-docs/update.html)
- [GitHub repository](https://github.com/keshavsoft/json-file-operations-update)
- [npm package](https://www.npmjs.com/package/json-file-operations-update)
- [JSON File Operations documentation home](https://keshavsoft.github.io/json-file-operations-docs/)

## License

MIT — KeshavSoft.
