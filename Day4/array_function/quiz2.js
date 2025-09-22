const venti = [
  { name: "iced americano", price: 2000, shots: 2 },
  { name: "iced latte", price: 3000, shots: 2 },
  { name: "iced mocha", price: 3000, shots: 2 },
  { name: "strawberry latte", price: 4000, shots: 0 },
  { name: "mango ade", price: 3500, shots: 0 },
];

const a = (x) => {
  x.shots = x.shots + 1;
  return x;
};

const b = (x) => {
  const plusMony = x.price >= 3500 ? 500 : 200;
  x.price = x.price + plusMony;
  return x;
};

const c = (x) => {
  x.name = "venti " + x.name;
  return x;
};

const aa = venti.map(a);
const bb = venti.map(b);
const cc = venti.map(c);

console.log(aa);
console.log(bb);
console.log(cc);
