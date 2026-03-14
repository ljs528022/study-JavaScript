// 히어로가 몬스터를 공격하여 성장하는 게임을 제작한다.

// 히어로 객체
// 이름, 체력, 공격력, 방어력
// 공격하기: 공격 대상의 몬스터 체력을 공격력만큼 제거하고
//          방어력만큼 몬스터의 공격을 방어한다.
// const hero = {};
// hero.name = "홍길동";
// hero.hp = 20;
// hero.str = 10;
// hero.def = 4;

// // 히어로 공격하기 함수
// hero.attack = function (monster) {
//     if (monster) {
//         // 히어로 공격
//         monster.hp -= hero.str;

//         // 방어력 계산
//         // 몬스터의 방어력이 히어로의 공격력 보다 높으면 1로, 아니면 계산된 데미지로 받음
//         let totalDamege =
//             hero.def - monster.str < 0 ? 1 : hero.def - monster.str;

//         // 몬스터 공격
//         hero.hp -= totalDamege;

//         // 전투 후 몬스터 생존 유무 확인
//         monster.checkAlive();
//     }
// };

// // 몬스터 객체
// // 이름, 체력, 공격력, 생존 유무(true)
// // 전투 후 체력 반영: 전투 후 hp가 0이하라면 생존 유무를 false로 변경한다.
// // 만약 사망했다면, 이름 프로퍼티를 삭제한다.
// const monster = {};
// monster.name = "슬라임";
// monster.hp = 50;
// monster.str = 6;
// monster.alive = true;

// // 몬스터 생존유무 확인
// monster.checkAlive = function () {
//     this.alive = monster.hp > 0;

//     if (!this.alive) {
//         delete monster.name;
//     }
// };

// // 죽을 때 까지 공격
// hero.attack(monster);
// hero.attack(monster);
// hero.attack(monster);
// hero.attack(monster);
// hero.attack(monster);

// // 그후 각자 HP 확인
// console.log(hero.hp);
// console.log(monster.hp);

// // 죽었으면 undefined
// console.log(monster.name);

// -------------------------------------------------------

// 마켓에서 판매하는 상품은 단 1개이다.
// 이름, 상품명, 가격, 재고
// 판매하기: 고객마다 쿠폰 할인율이 다르다.
//          구매한 고객의 쿠폰 할인율을 적용해서 판매한다.

// 고객 객체를 2개 정의한다.
// 이름, 잔고, 쿠폰 할인율
// 고객 2명은 서로 할인율을 다르게 설정한다.
const market = {};

market.name = "역삼 마트";
market.productName = "사과";
market.productPrice = 2000;
market.productStock = 15;
market.sellProduct = function (customer) {
    let disCountPrice = 1 - customer.disCount / 100;

    customer.money -= this.productPrice * disCountPrice;
    this.productStock--;
};

const customer1 = {};

customer1.name = "곽춘배";
customer1.money = 30000;
customer1.disCount = 10;

const customer2 = {};
customer2.name = "김철수";
customer2.money = 45000;
customer2.disCount = 30;

market.sellProduct(customer1);
console.log(`${customer1.name}님의 잔액 : ` + customer1.money);

market.sellProduct(customer2);
console.log(`${customer2.name}님의 잔액 : ` + customer2.money);
