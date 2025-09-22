const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const a = (x) => {
  return x * 3;
};

const b = (x) => {
  if (x < 5) {
    return x * 2;
  } else {
    return x * 3;
  }
};

const c = (x) => {
  return x % 2 == 1 ? "😳" : "🥶";
};

const d = (x) => {
  return x + ":00";
};

const aaa = arr.map(a);
const bbb = arr.map(b);
const ccc = arr.map(c);
const ddd = arr.map(d);

console.log(aaa);
console.log(bbb);
console.log(ccc);
console.log(ddd);
