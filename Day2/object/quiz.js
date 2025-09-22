const movie_p = +prompt(
  "영화 종료(1: 일반 12,000원 / 2: 3D 15,000원 / 3: IMAX 18,000"
);
const age_p = +prompt("나이를 입력하시오.");
const snack_p = +prompt("간식(1. 팝콘 / 2. 음료 / 3. 없음");
const seat_p = +prompt("1. 일반 / 2. 프리미엄 / 3. VIP");

const movie = {
  1: 12000,
  2: 15000,
  3: 18000,
};
const snack = {
  1: 5000,
  2: 2000,
  3: 0,
};
const seat = {
  1: 0,
  2: 5000,
  3: 10000,
};

const val = movie[movie_p] + snack[snack_p] + seat[seat_p];

if (age_p <= 7) {
  money = val * 0.5;
} else if (age_p >= 8 && age_p <= 19) {
  money = val * 0.7;
} else if (age_p >= 65) {
  money = 0;
} else {
  money = val;
}

window.alert(`최종 결제 금액은 ${money}원 입니다.`);
