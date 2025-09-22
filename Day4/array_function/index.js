const arr = [1, 3, 5, 7, 9];

// const double = (x) => {
//   return x * 2;
// };
// const plus10 = (x) => {
//   return x + 10;
// };
// const result = arr.map(plus10);
// console.log(result);

// const a = (x) => {
//   return x >= 3 && x <= 7;
// };

// const aa = arr.filter(a);
// console.log(aa);

const a = (x) => {
  return x == 5;
};

const b = (x) => {
  return x % 2 == 0;
};

const aa = arr.some(a);
console.log(aa);
const bb = arr.some(b);
console.log(bb);
