const classroom = [
  { name: "A", capacity: 20, student: 18, lecture: "java" },
  { name: "B", capacity: 20, student: 19, lecture: "python" },
  { name: "C", capacity: 20, student: 20, lecture: "javascript" },
];

const lecture_p = prompt("듣고싶은 과목 선택: java, python, javascript");

if (lecture_p == "java") {
  classroom[0].student += 1;
  console.log(classroom[0]);
}
