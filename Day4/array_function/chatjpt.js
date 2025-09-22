const animals = [
  "elephant",
  "cat",
  "dog",
  "giraffe",
  "eagle",
  "lion",
  "tiger",
  "monkey",
  "bear",
  "zebra",
  "ant",
];

// "a" 또는 "o"을 포함하는 동물만 고르고 길이가 5글자 이상인 것만 남기고 문자를 소문자로 바꾼 뒤 결과를 배열로 출력하라.

const val = animals
  .filter((x) => x.includes("a") || x.includes("o"))
  .filter((x) => x.length >= 5)
  .map((x) => x.toLowerCase());

console.log(val);
