function createNode(value = null) {
  const node = {
    value,
    nextNode: null,
  };

  return node;
}

function createLinkedList(name = "") {
  const obj = {
    name,
    head: null,
    tail: null,

    append(value) {
      const node = createNode(value);

      if (this.head === null) {
        this.head = node;
      } else {
        this.tail.nextNode = node;
      }

      this.tail = node;
    },

    prepend(value) {
      const node = createNode(value);

      if (this.head === null) {
        this.tail = node;
      } else {
        node.nextNode = this.head;
      }

      this.head = node;
    },

    size() {
      let n = 0;
      let currentNode = this.head;

      while (currentNode !== null) {
        n++;
        currentNode = currentNode.nextNode;
      }

      return n;
    },

    getHead() {
      return this.head?.value;
    },

    getTail() {
      return this.tail?.value;
    },

    at(index) {
      if (!Number.isInteger(index) || index < 0) return undefined;

      let currentNode = this.head;

      for (let i = 0; i < index && currentNode !== null; i++) {
        currentNode = currentNode.nextNode;
      }

      return currentNode?.value;
    },

    pop() {
      if (this.head === null) return undefined;

      const value = this.head.value;
      this.head = this.head.nextNode;

      if (this.head === null) this.tail = null;

      return value;
    },

    contains(value) {
      let currentNode = this.head;

      while (currentNode !== null) {
        if (currentNode.value === value) {
          return true;
        }

        currentNode = currentNode.nextNode;
      }

      return false;
    },

    findIndex(value) {
      let currentNode = this.head;
      let index = 0;

      while (currentNode !== null) {
        if (currentNode.value === value) return index;

        currentNode = currentNode.nextNode;
        index++;
      }

      return -1;
    },

    toString() {
      if (this.head === null) return "";

      const nodes = [];
      let currentNode = this.head;

      while (currentNode !== null) {
        nodes.push(`( ${currentNode.value} )`);
        currentNode = currentNode.nextNode;
      }

      console.log(`${nodes.join(" -> ")} -> null`);
    },

    insertAt(index, ...values) {
      let size = this.size();
      if (0 > index || index > size - 1)
        throw new RangeError("Value out of range");

      if (!Number.isInteger(index))
        throw new TypeError("Index must be a integer");

      if (values.length === 0) return;

      let previousNode = null;
      let currentNode = this.head;

      for (let i = 0; i < index; i++) {
        previousNode = currentNode;
        currentNode = currentNode.nextNode;
      }

      let firstNewNode = null;
      let lastNewNode = null;

      for (const value of values) {
        const newNode = createLinkedList();
        newNode.value = value;

        if (firstNewNode === null) {
          firstNewNode = newNode;
        } else {
          lastNewNode.nextNode = newNode;
        }

        lastNewNode = newNode;
      }

      lastNewNode.nextNode = currentNode;

      if (previousNode === null) {
        this.head = firstNewNode;
      } else {
        previousNode.nextNode = firstNewNode;
      }
    },

    removeAt(index) {
      if (!Number.isInteger(index)) {
        throw new TypeError("Index must be a integer");
      }

      let size = this.size();
      if (0 > index || index > size - 1) {
        throw new RangeError("Value out of range");
      }

      if (index === 0) {
        this.head = this.head.nextNode;

        if (this.head === null) {
          this.tail = null;
        }

        return;
      }

      let previousNode = this.head;

      for (let i = 0; i < index - 1; i++) {
        previousNode = previousNode.nextNode;
      }

      const removedNode = previousNode.nextNode;
      previousNode.nextNode = removedNode.nextNode;

      if (removedNode === this.tail) {
        this.tail = previousNode;
      }
    },
  };

  return obj;
}

function createHashMap(loadFactor = 0.75, capacity = 16) {
  let buckets = new Array(capacity);
  let size = 0;

  function hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
    }

    return hashCode;
  }

  function lookForKey(list, key) {
    if (list === undefined) return undefined;

    let currentNode = list.head;
    while (currentNode !== null) {
      if (currentNode.value[0] === key) {
        return currentNode;
      }

      currentNode = currentNode.nextNode;
    }

    return undefined;
  }

  function returnNode(key) {
    const hashKey = hash(key);
    const node = lookForKey(buckets[hashKey], key);

    return node;
  }

  function insertEntrie(key, value) {
    const hashKey = hash(key);

    if (buckets[hashKey] === undefined) {
      const list = createLinkedList();
      list.append([key, value]);
      buckets[hashKey] = list;
      size++;
    } else {
      const node = lookForKey(buckets[hashKey], key);

      if (node === undefined) {
        buckets[hashKey].append([key, value]);
        size++;
      } else {
        node.value = [key, value];
      }
    }
  }

  function reinsertBuckets() {
    size = 0;
    const hashMapEntries = hashMap.entries();
    const newCapacity = 2 * capacity;
    const newBuckets = new Array(newCapacity);
    // console.log(buckets.length, capacity);
    capacity = newCapacity;
    buckets = newBuckets;
    hashMapEntries.forEach(([key, value]) => {
      insertEntrie(key, value);
    });
    // console.log(buckets.length, capacity);
  }

  const hashMap = {
    set(key, value) {
      insertEntrie(key, value);

      // if the hash map exceeds the load factor (for later):
      if (size / capacity > loadFactor) {
        reinsertBuckets();
      }
    },

    get(key) {
      const node = returnNode(key);
      return node?.value[1];
    },

    has(key) {
      const node = returnNode(key);
      return node !== undefined;
    },

    remove(key) {
      const node = returnNode(key);

      if (node === undefined) return false;

      const hashKey = hash(key);
      const index = buckets[hashKey].findIndex(node.value);
      buckets[hashKey].removeAt(index);
      size--;

      return true;
    },

    length() {
      let n = 0;

      buckets.forEach((list) => {
        n += list.size();
      });

      return n;
    },

    clear() {
      buckets = new Array(capacity);
      size = 0;
    },

    keys() {
      let keysList = [];

      buckets.forEach((list) => {
        if (list !== undefined) {
          let currentNode = list.head;
          while (currentNode !== null) {
            keysList.push(currentNode.value[0]);
            currentNode = currentNode.nextNode;
          }
        }
      });

      return keysList;
    },

    values() {
      let valuesList = [];

      buckets.forEach((list) => {
        if (list !== undefined) {
          let currentNode = list.head;
          while (currentNode !== null) {
            valuesList.push(currentNode.value[1]);
            currentNode = currentNode.nextNode;
          }
        }
      });

      return valuesList;
    },

    entries() {
      const entries = [];

      buckets.forEach((list) => {
        if (list !== undefined) {
          let currentNode = list.head;
          while (currentNode !== null) {
            entries.push(currentNode.value);
            currentNode = currentNode.nextNode;
          }
        }
      });

      return entries;
    },
  };

  return hashMap;
}

module.exports = createHashMap;
