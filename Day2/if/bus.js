const route = +window.prompt(
  "노선을 선택하시오.(1. 시내버스 2. 광역버스 3. 마을버스)"
);
const age = +window.prompt("나이를 입력하시오");

if (route == 1) {
  money = 1200;
} else if (route == 2) {
  money = 2000;
} else if (route == 3) {
  money = 1000;
}

if (age < 8 || age > 64) {
  window.console.log("무료입니다.");
} else if (age > 7 && age < 20) {
  window.console.log(`버스 요금 ${money * 0.7}입니다.`);
} else {
  window.console.log(`버스 요금 ${money}입니다.`);
}
