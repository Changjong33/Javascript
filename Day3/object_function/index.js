// const calculator = {
//   num: 0,
//   add: function (x, y) {
//     return x + y;
//   },
//   sdf: function (x, y) {
//     return x - y;
//   },
//   jdk: function (x, y) {
//     return x * y;
//   },
//   cix: function (x, y) {
//     return x ** y;
//   },
// };

// const baskinrabbins = {
//   icecream: function (flavor) {
//     return `${flavor}맛 아이스크림이 나왔습니다.`;
//   },
//   coffee: function (shots) {
//     return `샷 ${shots}번 들어간 커피가 나왔습니다.`;
//   },
//   cake: function (topping) {
//     return `${topping}가 추가된 아이스케이크 나왔습니다.`;
//   },
// };

// const a = baskinrabbins.icecream("요거트");
// const b = baskinrabbins.coffee(3);
// const c = baskinrabbins.cake("바닐라");

// console.log(a);
// console.log(b);
// console.log(c);

const point = {
  x: 0,
  up: function () {
    this.x = this.x + 1;
  },
  down: function () {
    this.x = this.x - 1;
  },
};
