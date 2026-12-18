# @keshavsoft/json-file-operations-update

Versioned Node.js JSON-file update actions. The package entry point is `src/index.js`; it re-exports the current implementation from `src/v1/index.js`.

## Install

```bash
npm install @keshavsoft/json-file-operations-update
```

## API

```js
import { updateById, replaceById, mergeById, updateMany, updateWithTimeStamp } from "@keshavsoft/json-file-operations-update";
```

Every action is an individual function. See its source file for its arguments and return value. File paths are supplied by the caller; application-specific path resolution is intentionally outside this package.

## Tests

```bash
npm test
```

Each exposed function has its own `test/v1/{function}/` fixture and test.
# json-file-operations-update
