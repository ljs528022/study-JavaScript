// 두 정수의 덧셈, 결과 출력
// const add = (num1, num2, callback) => {
//     if (callback) {
//         callback(add(num1, num2));
//     }

//     return num1 + num2;
// };

// const result = add(1, 3, console.log);

// 두 정수의 곱셈, 결과에 2를 곱해서 출력
// const multiply = (num1, num2, callback) => {
//     if (callback) {
//         return callback(num1 * num2);
//         // callback(num1 * num2);
//         // return;
//     }

//     return num1 * num2;
// };
// multiply(10, 2, (result) => console.log(result * 2));
// const result = multiply(10, 2);

// 성씨와 이름을 전달 받아서 전체 이름을 만든 뒤 "000님" 출력
// const getName = (firstName, lastName, callback) => {
//     if (callback) {
//         return callback(lastName + firstName);
//         // callback(lastName + firstName);
//         // return;
//     }

//     return lastName + firstName;
// };

// const result = getName("정식", "이", (fullName) => {
//     return fullName + "님";
// });

// console.log(result);

// getName("길동", "홍", (fullName) => {
//     console.log(fullName + "님");
// });

// 상품 1개 가격과 총 가격을 입력받고 개수를 알아낸 뒤
// 개수가 5개 이하라면 true 아니면 false 리턴
// const getProductInfo = (price, totalPrice, callback) => {
//     let stock = totalPrice / price;

//     if (callback) {
//         return callback(stock);
//     }
//     return stock;
// };

// const result = getProductInfo(500, 5000, (stockCheck) => {
//     return stockCheck <= 5;
// });
// console.log(result);

// 농장에서 축사 대청소를 하려고 한다.
// 소와 돼지의 총 마리 수를 각각 비교해 가축 중 수가 적은 쪽의 동물 이름을 리턴
// 두 수는 절대 같지 않다.
// const getAnimalCount = (cowCount, pigCount, callback) => {
//     if (callback) {
//         return callback(cowCount < pigCount);
//     }

//     return cowCount < pigCount;
// };

// const result = getAnimalCount(5, 4, (result) => {
//     return result ? "cow" : "pig";
// });
// console.log(result);

// 학생의 국어, 영어, 수학 점수를 전달받아서 평균을 구한 뒤
// 정확히 60점일 경우 합격, 아니면 불합격
// const getAvg = (kor, eng, math, callback) => {
//     let total = kor + eng + math;
//     let avg = total / 3;

//     if (callback) {
//         return callback(avg);
//     }

//     return avg;
// };

// const result = getAvg(60, 75, 80, (avg) => {
//     return avg === 60 ? "합격" : "불합격";
// });
// console.log(result);

// 1 ~ n까지 합을 구한 뒤 5000이상이면 5000을 빼고 출력
// const getTotalPlus = (num, callback) => {
//     let total = 0;
//     for (let i = 0; i < num; i++) {
//         total += i + 1;
//     }

//     if (callback) {
//         return callback(total);
//     }

//     return total;
// };

// const result = getTotalPlus(100, (total) => {
//     return total - (total >= 5000 && 5000);
// });
// console.log(result);

// n ~ m에서 첫 번째로 짝수인 숫자를 찾고, 그 숫자가 10 이상이면 true 아니면 false
// const findEvenNum = (num1, callback) => {
//     let evenNum = num1 + (num1 % 2 != 0 && 1);
//     if (callback) {
//         return callback(evenNum);
//     }

//     return evenNum;
// };

// const result = findEvenNum(31, (even) => {
//     console.log(even);
//     return even >= 10;
// });

// console.log(result);

// 두 정수의 뺄셈 결과와 두 정수의 곱셈 결과가 각각 5이상 50이상이면 true
// const minus = (num1, num2, callback) => {
//     if (callback) {
//         return callback(num1 - num2);
//     }

//     return num1 - num2;
// };

// const multiply = (num1, num2, callback) => {
//     if (callback) {
//         return callback(num1 * num2);
//     }

//     return num1 * num2;
// };

// const checkResult = (num1, num2, callback) => {
//     let minsuResult = minus(num1, num2);
//     let multiplyResult = multiply(num1, num2);
//     let condition = minsuResult >= 5 && multiplyResult >= 50;

//     if (callback) {
//         return callback(condition);
//     }

//     return condition;
// };

// checkResult(10, 5, console.log);
