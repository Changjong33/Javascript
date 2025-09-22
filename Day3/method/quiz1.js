const val = prompt("비밀번호 를 설정하시오.(4 ~ 12 글자수)");

if (val.length < 4 || val.length > 12) {
  console.log("비밀번호 길이가 맞지않습니다.");
} else if (!val.includes("@") && !val.includes("!") && !val.includes("#")) {
  console.log("비밀번호에 @, !, #이 없습니다.");
} else if (!val.startsWith("it")) {
  console.log("비밀번호 시작이 it가 아닙니다.");
} else {
  console.log("올바르게 비밀번호를 만들었습니다!");
}
