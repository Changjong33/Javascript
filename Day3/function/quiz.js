// const val = prompt("숫자를 입력하시오.");

// const eee = sipping(val);
// console.log(eee);

// function sipping(nval) {
//   if (nval % 2 == 1) {
//     return "홀수";
//   } else {
//     return "짝수";
//   }
// }

// const val2 = prompt("숫자를 입력하시오.");

// const aaa = emogi(val2);
// console.log(aaa);

// function emogi(nval2) {
//   if (nval2 > 10) {
//     return "💛";
//   } else {
//     return "😺";
//   }
// }

// const asdf = icecream("바닐라");
// const adls = icecream("초코");

// console.log(asdf);
// console.log(adls);

// function icecream(nval3) {
//   return `${nval3}맛보다 바.로.너`;
// }

// const val = +prompt("숫자를 입력하시오.");
// const val1 = +prompt("숫자를 입력하시오.");

// const d = xxyy(val, val1);
// console.log(d);

// function xxyy(x, y) {
//   return x > y ? x ** y : { first: x, second: y };
// }

// const val2 = +prompt("숫자를 입력하시오.");
// const val3 = +prompt("숫자를 입력하시오.");
// const val4 = +prompt("숫자를 입력하시오.");

// const s = xxyyzz(val2, val3, val4);
// console.log(s);

// function xxyyzz(x, y, z) {
//   a = x > y ? x : y;
//   b = y > z ? y : z;
//   c = a > b ? a : b;
//   return c;
// }

// const z = ymd(2025, 9, 17);
// console.log(z);

// function ymd(year, month, date) {
//   return `${year}-${month}-${date}`;
// }

const a = hembu("핫크리스피버서", "쉑쉑", "제코");
console.log(a);

function hembu(burger, side, drink) {
  return { main: burger, side: side, drink: drink };
}

const krw = prompt("얼마를 환전 하시겠습니까?");
const nation = prompt("usa, jpy, thb 중 선택");

const d = exchange(krw, nation);
console.log(d);

function exchange(krw, nation) {
  if (nation == "usa") {
    return krw / 1381.6;
  } else if (nation == "jpy") {
    return krw / 9.43;
  } else if (nation == "thb") {
    return krw / 43.54;
  } else {
    return krw;
  }
}
