const val = +window.prompt("숫자를 입력하시오");

if (val > 0 && val % 2 == 1) {
  window.console.log("양의 홀수");
} else if (val > 0 && val % 2 == 0) {
  window.console.log("양의 짝수");
} else if (val == 0) {
  window.console.log("0");
} else if (val < 0 && val % 2 == -1) {
  window.console.log("음의 홀수");
} else if (val < 0 && val % 2 == 0) {
  window.console.log("음의 짝수");
}
