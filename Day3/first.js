"use strict";
const obj = {
    name: "arpan",
    age: 21,
    balance: 420
};
// const obj2:Partial<customers>={
//     name:"arpan"
// }
// partial means ja kono likte pare
// const obj2:Required<customers>={
//     name:"arpan",
//     age:21,
//     balance:200
// }
// required mana sob likhte hoba vitora
// const obj2:Readonly<customers>={
//     name:"arpan",
//     age:21,
//     balance:200
// }
//read korta parbo . baira thaka kono cahnge korta parbo na \
function greet(a) {
    console.log(a);
    return a + 4;
}
console.log(greet(10));
function meet(num, a) {
    console.log(a);
    console.log(num);
}
meet("arpan", 10);
// default parameter
function neet(a = "arpan") {
    console.log(a);
}
neet();
neet("darpan");
//optional parameter
function gate(a) {
    console.log(a || "souma");
}
gate("sanju");
gate();
// arro function
const sum = (a, b) => {
    return a + b;
};
console.log(sum(2, 4));
// call back function
function placeorder(order, callback) {
    const amount = order + 10;
    callback(amount);
}
placeorder(10, (amount) => {
    console.log(amount);
});
// rest parameter
function total(...arr) {
    let ans = 0;
    arr.forEach((val) => ans = ans + val);
    console.log(ans);
}
total(1, 3, 55, 6, 57, 7688, 67, 8); // akahana total return hoba 
const obj4 = {
    name: "arpan",
    age: 21,
    salary: "150 rupya",
    id: 101
};
