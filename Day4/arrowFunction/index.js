const a = (x) => {
  return x * 2;
};

const b = (x) => {
  return x - 500;
};

const c = (x, y) => {
  return x > y ? x : y;
};

const d = (str) => {
  return str.length;
};

const e = (str) => {
  return str.length > 10 ? "길이가 길어요" : "길이가 적당해요";
};

const f = (str) => {
  return `${str}을 하다니 럭키비키잖아😁`;
};

const g = (x, y) => {
  return x ** y;
};

const h = (str) => {
  return str.includes("a", "b") ? "a, b 포함" : "a,b 미포함";
};

const i = (x) => {
  return [x, x * 2, x * 3, x * 4, x * 5, x * 6, x * 7, x * 8, x * 9];
};

const j = (str, x) => {
  return str.slice(0, x + 1);
};

const aa = a(2);
const bb = b(2);
const cc = c(7, 10);
const dd = d("안녕하시오.");
const ee = e("ㅁㄴㅇㄻㄴㅇㄻㄴㅇㄻㄴㅇㄹ");
const ff = f("으하하하");
const gg = g(10, 10);
const hh = h("bjlfksdjoia");
const ii = i(2);
const jj = j("으하하하하하하", 3);

console.log(aa);
console.log(bb);
console.log(cc);
console.log(dd);
console.log(ee);
console.log(ff);
console.log(gg);
console.log(hh);
console.log(ii);
console.log(jj);
