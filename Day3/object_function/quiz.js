// const venti = {
//   sales: 0,
//   menu: [
//     { name: "아아", price: 2000 },
//     { name: "라떼", price: 3000 },
//     { name: "에이드", price: 3800 },
//   ],
//   sell: function (num) {
//     this.sales += this.menu[num - 1].price;
//     console.log(
//       `${this.menu[num - 1].name}가
//       ${this.menu[num - 1].price}원에 판매되었습니다.`
//     );
//     console.log(`현재 매출은 총 ${this.sales}원입니다.`);
//   },
// };

// venti.sell(1);
// venti.sell(3);
// venti.sell(2);
// venti.sell(2);

const sub = {
  sales: 0,
  menu: [
    { name: "서브웨이클럽", price: 7000, stock: 3 },
    { name: "BLT", price: 7500, stock: 2 },
    { name: "에그마요", price: 5000, stock: 2 },
    { name: "쉬림프", price: 8000, stock: 0 },
  ],
  aa: function (num) {
    if (this.menu[num - 1].stock == 0) {
      console.log("품절입니다.");
    } else {
      this.sales += this.menu[num - 1].price;
      this.menu[num - 1].stock += -1;
      console.log(`${this.menu[num - 1].name}이(가)
        ${this.menu[num - 1].price}원에 판매되었습니다.`);
      console.log(`총 매출액은 ${this.sales}입니다.`);
    }
  },
  bb: function (num) {
    this.menu[num - 1].stock += 1;
    console.log(`${this.menu[num - 1].name} 재고가 추가 되었습니다.`);
  },
};

sub.aa(1);
sub.aa(1);
sub.aa(1);
sub.aa(3);
sub.aa(3);
sub.aa(2);
sub.aa(2);
sub.aa(4);
sub.aa(1);
sub.bb(4);
sub.aa(4);
