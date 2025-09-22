const pizzaschool = {
  sales: 0,
  menu: [
    { name: "치즈투성이", price: 1000, stock: 2 },
    { name: "파인애플", price: 1500, stock: 1 },
    { name: "민트", price: 6000, stock: 6 },
  ],
  order: function (num) {
    if (this.menu[num - 1].stock > 0) {
      this.sales += this.menu[num - 1].price;
      this.menu[num - 1].stock += -1;
      console.log(
        `${this.menu[num - 1].name}피자가 판매되었습니다. 현재 매출: 
        ${this.sales}원`
      );
    } else {
      console.log(`${this.menu[num - 1].name}피자는 품절입니다.`);
    }
  },
  restock: function (num) {
    this.menu[num - 1].stock += 1;
    console.log(
      `${this.menu[num - 1].name}피자 재고가 충당되었습니다. 현재 재고: 
      ${this.menu[num - 1].stock}개`
    );
  },
  add: function (name, price, stock) {
    if (typeof name != "string" || name == "" || price < 0 || stock < 0) {
      console.log("올바르지 않은 데이터 입니다.");
    } else {
      this.menu.push({ name: name, price: price, stock: stock });
    }
  },
};

pizzaschool.order(1);
pizzaschool.order(1);
pizzaschool.order(1);
pizzaschool.order(1);
pizzaschool.order(2);
pizzaschool.order(2);
pizzaschool.order(2);
pizzaschool.order(3);
pizzaschool.add("두리안", 10000, 100);
pizzaschool.order(4);
