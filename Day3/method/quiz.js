const val = prompt("문자를 입력하시오.");

if (val.length >= 10) {
  console.log("단어가 너무 깁니다.");
} else {
  console.log(val.toUpperCase());
}

const val1 = prompt("문자를 입력하시오.");

console.log(val1.split(" "));

const val2 = prompt("문자를 입력하시오.");

if (val2 == val2.toUpperCase()) {
  console.log(val2.toLowerCase());
} else {
  console.log(val2.toUpperCase());
}

const val3 = prompt("이메일을 입력하시오.");

if (val3.includes("@")) {
  console.log("올바른 이메일입니다.");
} else {
  console.log("바르지 않은 이메일입니다.");
}
