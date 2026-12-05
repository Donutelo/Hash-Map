# Hash-Map

A hash map implemented in JavaScript as a learning exercise. It does not use `Map` or plain objects for storage: data lives in an array of buckets, and collisions are handled with separate chaining.

> The linked list used in each bucket was implemented in a separate repository. It is included in `HashMap.js` only as a dependency and is not documented here.

## How it works

1. The key (a string) goes through a polynomial hash function (prime multiplier 31, result bounded by the current capacity) that produces a bucket index.
2. Each bucket is a linked list that stores `[key, value]` pairs.
3. If two keys land in the same bucket, their pairs are chained in the same list.
4. Setting an existing key updates its value instead of adding a duplicate.
5. After each `set`, if `number of keys / capacity` exceeds the load factor, the capacity is **doubled** and every pair is reinserted (rehash).

Defaults: capacity 16 and load factor 0.75. With these values, the first rehash happens when the 13th key is inserted.

## Installation

```bash
git clone https://github.com/Donutelo/Hash-Map.git
cd Hash-Map
npm install
```

## Usage

The module exports a factory function, not a class:

```js
const createHashMap = require("./HashMap");

const hashMap = createHashMap(); // createHashMap(loadFactor, capacity)

hashMap.set("name", "Ana");
hashMap.get("name");    // "Ana"
hashMap.has("age");     // false
hashMap.length();       // 1
hashMap.keys();         // ["name"]
hashMap.entries();      // [["name", "Ana"]]
hashMap.remove("name"); // true
```

## Methods

| Method | Description |
| --- | --- |
| `set(key, value)` | Inserts the pair, or updates the value if the key already exists |
| `get(key)` | Returns the value for the key, or `undefined` if it is missing |
| `has(key)` | Returns `true` if the key exists, `false` otherwise |
| `remove(key)` | Removes the pair and returns `true`; returns `false` if the key is missing |
| `length()` | Returns the number of stored keys |
| `clear()` | Removes all pairs |
| `keys()` | Returns an array with all keys |
| `values()` | Returns an array with all values |
| `entries()` | Returns an array with all `[key, value]` pairs |

The order of `keys()`, `values()` and `entries()` follows the bucket order, not the insertion order.

## Tests

Tests use [Jest](https://jestjs.io/) and live in `HashMap.spec.js`:

```bash
npm test
```

To run in watch mode:

```bash
npm run watch
```

Notes:

- The collision tests use the keys `"A"` and `"Q"`, which only collide with the default capacity of 16.
- The rehash test is intentionally disabled (`describe.skip`). It relies on `console.log` calls inside `reinsertBuckets`, which are commented out in the code.

## Limitations

- Keys must be strings.
- The hash depends on the current capacity, so every key is reinserted on each rehash.
- The capacity only grows: removing keys never shrinks the table.

## Structure

```
├── HashMap.js        # hash map (plus the helper linked list)
├── HashMap.spec.js   # Jest tests
├── package.json
└── README.md
```
