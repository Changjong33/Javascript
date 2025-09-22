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

// const quiz1 = (x) => {
//   return x.length >= 6;
// };

// const quiz2 = (x) => {
//   return !x.includes("m");
// };

// const a = fruits.filter(quiz1);
// const b = fruits.filter(quiz2);
// console.log(a);
// console.log(b);

// const quiz1 = (x) => {
//   return !(
//     x[0].includes("a") ||
//     x[0].includes("e") ||
//     x[0].includes("i") ||
//     x[0].includes("o") ||
//     x[0].includes("u")
//   );
// };

// const a = fruits.filter(quiz1);
// console.log(a);

// fruits.filter((x) => ["a", "e", "i", "o", "u"].some((v) => x.startsWith(v)));

// fruits
//   .filter((x) => ["i", "e"].some((v) => x.includes == v))
//   .filter((x) => (x.length >= 4).some((v) => x.toUpperCase));

// i, e를 포함하고 문자 길이가 4글자 이상인 애들만 찾고, 대문자화하기
const a = fruits
  .filter((v) => v.includes("i") || v.includes("e"))
  .filter((v) => v.length >= 4)
  .map((v) => v.toUpperCase());

console.log(a);
