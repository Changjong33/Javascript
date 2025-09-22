//rest 문법: 나머지 요소를 모아모아해서 배열로 만듬
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const [a, b, ...c] = arr; // rest
const [a1, b1, ...other] = c; //[3, 4, 5, 6, 7, 8, 9]
const [a2, b2, ...happy] = other; // [5, 6]
const [a3, b3, c3] = happy;

const koreaIT = { a: "java", b: "python", c: "javascript", d: "c", e: "linux" };
