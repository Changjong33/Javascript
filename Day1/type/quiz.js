// const val1 = window.prompt("수를 입력하시오.");
// const val2 = window.prompt("수를 입력하시오.");

// const number1 = Number(val1);
// const number2 = Number(val2);

// window.console.log(number1 + number2);

// const year = Number(window.prompt("몇년생이신가요?"));

// window.console.log(`${year}년생은 ${2026 - year}살입니다.`);

const nval = Number(window.prompt("정사각형 한변의 길이를 입력하시오."));
window.console.log(`한 변의 길이 ${nval}인 정사각형의 넓이: ${nval * nval}`);

const nval1 = Number(window.prompt("삼각형의 밑면을 입력하시오."));
const nval2 = Number(window.prompt("삼각형의 높이를 입력하시오."));

window.console.log(
  `밑변 ${nval1}과 높이 ${nval2}인 삼각형의 넓이는 ${(nval1 * nval2) / 2}`
);

const nval3 = Number(window.prompt("원화를 입력하시오."));
window.console.log(`${nval3}원은 ${nval3 / 10}엔 입니다.`);

const nval4 = Number(window.prompt("몇분인지 입력하시오."));
window.console.log(`분: ${nval4} 초: ${nval4 * 60}`);
