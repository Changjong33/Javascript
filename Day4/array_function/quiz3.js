const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const a = (x) => {
  return x <= 5;
};

const b = (x) => {
  return x == 2 || x == 5;
};

const c = (x) => {
  return x % 2 == 0;
};

const d = (x) => {
  return x ** x < 50;
};

const aa = arr.filter(a);
const bb = arr.filter(b);
const cc = arr.filter(c);
const dd = arr.filter(d);

console.log(aa);
console.log(bb);
console.log(cc);
console.log(dd);
