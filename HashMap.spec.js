const createHashMap = require("./HashMap");

describe("The set method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If it wasn't before, the value is correctly inserted", () => {
    hashMap.set("BCA", "ABC");
    expect(hashMap.get("BCA")).toBe("ABC");
  });

  test("If a value not inserted is searched, undefined is returned", () => {
    expect(hashMap.get("BCA")).toBe(undefined);
  });

  test("If a value was already inserted, it is updated instead", () => {
    hashMap.set("ABC", "ABC");
    hashMap.set("ABC", "CBA");
    expect(hashMap.get("ABC")).toBe("CBA");
  });

  test("If there is a collision, both values remain accessible", () => {
    // This only works if the capacity is 16, because of the module
    hashMap.set("A", "ABC");
    hashMap.set("Q", "CBA");
    expect(hashMap.get("A")).toBe("ABC");
    expect(hashMap.get("Q")).toBe("CBA");
  });

  /* still didn't tested the size of the list */
});

describe("The get method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If the key isn't in the hash map, return undefined", () => {
    expect(hashMap.get("A")).toBe(undefined);
  });

  test("If the key is in the hash map, return its respective value", () => {
    hashMap.set("A", "ABC");
    expect(hashMap.get("A")).toBe("ABC");
  });

  test("Return the right value if there is a collision", () => {
    // This only works if the capacity is 16, because of the module
    hashMap.set("A", "ABC");
    hashMap.set("Q", "CBA");
    expect(hashMap.get("A")).toBe("ABC");
    expect(hashMap.get("Q")).toBe("CBA");
  });

  test("Return undefined if there is collision and a missing key", () => {
    // This only works if the capacity is 16, because of the module
    hashMap.set("A", "ABC");
    expect(hashMap.get("Q")).toBe(undefined);
  });

  test("If a value is overwritten, the final value is returned", () => {
    hashMap.set("A", "ABC");
    hashMap.set("A", "CBA");
    expect(hashMap.get("A")).toBe("CBA");
  });
});

describe("The has method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If the value isn't on the hash map, returns false", () => {
    expect(hashMap.has("A")).toBe(false);
  });

  test("If the value is on the hash map, returns true", () => {
    hashMap.set("A", "ABC");
    expect(hashMap.has("A")).toBe(true);
  });
});

describe("The remove method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If the key isn't in the hash map, returns false", () => {
    expect(hashMap.remove("A")).toBe(false);
  });

  test("If the key is on the hash map, returns true", () => {
    hashMap.set("A", "ABC");
    expect(hashMap.remove("A")).toBe(true);
  });

  test("If the key is on the hash map, the node is removed", () => {
    hashMap.set("A", "ABC");
    hashMap.remove("A");

    expect(hashMap.get("A")).toBe(undefined);
    expect(hashMap.has("A")).toBe(false);
  });

  test("If there is collision, the right node is removed", () => {
    hashMap.set("A", "ABC");
    hashMap.set("Q", "CBA");
    hashMap.remove("Q");

    expect(hashMap.get("A")).toBe("ABC");
    expect(hashMap.get("Q")).toBe(undefined);
    expect(hashMap.has("Q")).toBe(false);
  });

  test("If there is collision, the right node is removed - testing when the node to be removed is at start", () => {
    hashMap.set("A", "ABC");
    hashMap.set("Q", "CBA");
    hashMap.remove("A");

    expect(hashMap.get("A")).toBe(undefined);
    expect(hashMap.get("Q")).toBe("CBA");
    expect(hashMap.has("A")).toBe(false);
  });
});

describe("The length method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If there isn't any keys, 0 is returned", () => {
    expect(hashMap.length()).toBe(0);
  });

  test("If there is only 1 key, 1 is returned", () => {
    hashMap.set("A", "ABC");
    expect(hashMap.length()).toBe(1);
  });

  test("If there is n keys, n is return", () => {
    hashMap.set("A", "ABC");
    hashMap.set("B", "DFG");
    hashMap.set("C", "HIJ");
    expect(hashMap.length()).toBe(3);
  });
});

describe("The clear method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If there isn't any keys, the list length is 0", () => {
    expect(hashMap.length()).toBe(0);
  });

  test("If there is only one key, this key is correctly removed", () => {
    hashMap.set("A", "ABC");
    hashMap.clear();

    expect(hashMap.length()).toBe(0);
  });

  test("If there is n keys, the keys are correctly removed", () => {
    hashMap.set("A", "ABC");
    hashMap.set("B", "DEF");
    hashMap.clear();

    expect(hashMap.length()).toBe(0);
  });
});

describe("The keys method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If there is only one key, the said key is returned in a list", () => {
    hashMap.set("A", "ABC");
    expect(hashMap.values()).toEqual(["A"]);
  });

  test("If there is multiples keys, the keys are in the list as well", () => {
    hashMap.set("A", "B");
    hashMap.set("B", "C");
    hashMap.set("C", "D");
    hashMap.set("D", "E");
    hashMap.set("E", "F");
    expect(hashMap.values()).toEqual(["A", "B", "C", "D", "E"]);
  });
});

describe("The values method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If there is only one value, the said value is returned in a list", () => {
    hashMap.set("A", "ABC");
    expect(hashMap.values()).toEqual(["ABC"]);
  });

  test("If there is multiples values, the values are in the list as well", () => {
    hashMap.set("A", "B");
    hashMap.set("B", "C");
    hashMap.set("C", "D");
    hashMap.set("D", "E");
    hashMap.set("E", "F");
    expect(hashMap.values()).toEqual(["B", "C", "D", "E", "F"]);
  });
});

describe("The entries method works", () => {
  let hashMap;

  beforeEach(() => {
    hashMap = createHashMap();
  });

  test("If the hash map is empty, returns am empty array", () => {
    expect(hashMap.entries()).toEqual([]);
  });

  test("If there is n entries, return the right list", () => {
    hashMap.set("A", "B");
    hashMap.set("B", "C");
    hashMap.set("C", "D");

    expect(hashMap.entries()).toEqual([
      ["A", "B"],
      ["B", "C"],
      ["C", "D"],
    ]);
  });
});

describe.skip("Passing the load factor duplicate the capacity", () => {
  let hashMap;
  let logSpy

  beforeEach(() => {
    hashMap = createHashMap();
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  test("The title is self-describing", () => {
    hashMap.set("apple", "red");
    hashMap.set("banana", "yellow");
    hashMap.set("carrot", "orange");
    hashMap.set("dog", "brown");
    hashMap.set("elephant", "gray");
    hashMap.set("frog", "green");
    hashMap.set("grape", "purple");
    hashMap.set("hat", "black");
    hashMap.set("ice cream", "white");
    hashMap.set("jacket", "blue");
    hashMap.set("kite", "pink");
    hashMap.set("lion", "golden");
    expect(logSpy).not.toHaveBeenCalled();
    hashMap.set("a", "b");
    expect(logSpy).toHaveBeenCalledTimes(2);
    expect(logSpy).toHaveBeenCalledWith(16, 16);
    expect(logSpy).toHaveBeenCalledWith(32, 32);
  });
});
