const val = Number(window.prompt("점수을 입력하시오."));
const val1 = val >= 60 ? "합격" : "불합격";

window.console.log(`${val1} 입니다.`);

const val2 = Number(window.prompt("숫자를 입력하시오."));
const val3 = Number(window.prompt("숫자를 입력하시오."));
const val4 = val2 > val3 ? val2 : val3;

window.console.log(`${val4}가 가장 큰 수입니다.`);

const val5 = Number(window.prompt("숫자를 입력하시오."));
const val6 = val5 > 0 ? "양수" : val5 < 0 ? "음수" : 0;

window.console.log(`${val6}`);

const val7 = Number(window.prompt("숫자를 입력하시오."));
const val8 = val7 % 2 == 1 ? "홀수" : "짝수";

window.console.log(`${val8}`);
