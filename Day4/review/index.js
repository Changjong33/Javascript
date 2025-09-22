const movie = prompt("영화제목을 입력하시오.");
const seat = prompt("좌석을 입력하시오.");
const start_time = prompt("시작 시간을 입력하시오.");

function ticket(movie, seat, start_time) {
  if (
    typeof movie != "string" ||
    typeof seat != "string" ||
    typeof start_time != "string"
  ) {
    return console.log("에러입니다.");
  }
  ticket_1 = {
    movie: movie,
    seat: seat,
    start_time: start_time,
    end_time: start_time.split(":")[0] + 2,
  };
}

const a = ticket(movie, seat, start_time);

console.log(
  `영화 제목: ${a.ticket_1.movie} 좌석: ${a.ticket_1.seat} 종료 시간: ${a.ticket_1.end_time}`
);
