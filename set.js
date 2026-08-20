const set = new Set([1, 2, 3]);
console.log("set.has(3) :>> ", set.has(3));
console.log("set.has(4) :>> ", set.has(4));

set.add(4).add(5);

let sum = 0;
for (const item of set) {
  console.log("item :>> ", item);
  sum += item;
}
console.log("sum :>> ", sum);

set.delete(2);
set.clear();
console.log("set :>> ", set);

// Task 2

const setArrs1 = new Set([1, 6, 9, 4, 9, 1, 5, 6]);
const arrs1 = [...setArrs1];
console.log("setArrs :>> ", setArrs1);
console.log("arrs1 :>> ", arrs1);

const arrs2 = [1, 6, 9, 4, 9, 1, 5, 6];
const arrs3 = [5, 10, 11];

const arrsResult = [...new Set([...arrs2, ...arrs3])];
console.log("setArrs :>> ", arrsResult);

// 3.1. ⭐ Challenge (за бажанням). З масиву
const messages = [
  { id: 1, name: "Ivo", message: "hello", date: new Date() },
  { id: 2, name: "Ivo", message: "how are you", date: new Date() },
  { id: 3, name: "Wally", message: "hi)", date: new Date() },
  { id: 4, name: "Wally", message: "fine)", date: new Date() },
];

const uniqueNames = [...new Set(messages.map((n) => n.name))];
console.log("nameSet :>> ", uniqueNames);

const mapUser = new Map();

messages.forEach((n) => {
  const userMessage = { message: n.message, date: n.date };
  if (!mapUser.has(n.name)) mapUser.set(n.name, [userMessage]);
  else mapUser.get(n.name).push(userMessage);
});
console.log("mapUser :>> ", mapUser);
