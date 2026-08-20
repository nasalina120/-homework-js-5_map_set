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

for (const key of map.keys()) {
  console.log(key);
}

for (const value of map.values()) {
  console.log(value);
}

// Task 2
const vocabulary = new Map();
vocabulary.set("1", "first").set("3", "third");

const textNumber =
  "This year I will enter the 1 grade. I have two brothers. I am the 3 child of my parents.";

function textNumtoWords(text) {
  return text
    .split(" ")
    .map((w) => (vocabulary.has(w) ? vocabulary.get(w) : w))
    .join(" ");
}
const textWords = textNumtoWords(textNumber);
console.log("textWords :>> ", textWords);
