// spread 연산자: ...

//3. 오브젝트 스프레드
const candy = { name: "sunkist", flavor: "lemon", kcal: 40 };
const chocolate = { name: "hershey", kcal: 100 };

const snack = { ...candy, ...chocolate };
