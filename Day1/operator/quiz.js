const age = Number(window.prompt("당신의 나이를 입력하시오."));

window.console.log(`당신은 ${age < 20 ? "미성년자" : "성인"}입니다.`);

const height = Number(window.prompt("당신의 키를 입력하시오."));

window.console.log(
  `해당 놀이기구는 탑승이 ${height < 140 ? "안됩니다" : "가능합니다"}.`
);

const number = Number(window.prompt("아무숫자를 입력하시오."));
const val3 = number <= 0 ? "0 또는 음수" : "양수";

window.console.log(`입력한 숫자는 ${val3}입니다.`);
