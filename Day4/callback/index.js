const kimchirice = () => {
  console.log("기름두르고 채소 볶기");
  console.log("김치랑 밥 넣고 섞기");
};

const ramen = () => {
  console.log("물 끓이기");
  console.log("면 넣고 스프 넣고 3분 기다리기");
};

const fried = () => {
  console.log("기름 두르고 계란 넣기");
  console.log("뒤집어 주고 그릇에 담기");
};

const a = (x) => {
  console.log("요리를 시작하겠소이다.🤗🤗🤗🤗🤗🤗");
  x();
  console.log("요리를 끝내겠소이다.🤪🤪🤪🤪🤪🤪");
};

a(kimchirice);
a(ramen);
a(fried);
