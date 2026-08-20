const arr = [
  [1, "first"],
  [3, "third"],
];

const map = new Map(arr);
console.log("map.size :>> ", map.size);

map.set(2, "second");

map.delete(3);

console.log("map :>> ", map);

console.log(map.get(2));

console.log("map.has() :>> ", map.has(2));
console.log("map.has() :>> ", map.has(3));

console.log([...map.keys()]);
console.log([...map.values()]);
