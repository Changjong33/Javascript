const fruits = [
  "watermelon",
  "apple",
  "melon",
  "grape",
  "banana",
  "peach",
  "kiwi",
  "pineapple",
  "strawberry",
  "orange",
  "plum",
];

const a = (x) => {
  return x.length;
};

const b = (x) => {
  return x.length >= 6 ? x.toUpperCase() : x.toLowerCase();
};

const c = (x) => {
  if (x.includes("a") || x.includes("e")) {
    return "꿀맛";
  } else {
    return "노맛";
  }
};

const d = (x) => {
  return x[0].toUpperCase() + x.slice(1, x.length);
};

const e = (x) => {
  return { name: x, length: x.length };
};

const aa = fruits.map(a);
const bb = fruits.map(b);
const cc = fruits.map(c);
const dd = fruits.map(d);
const ee = fruits.map(e);

console.log(aa);
console.log(bb);
console.log(cc);
console.log(dd);
console.log(ee);
