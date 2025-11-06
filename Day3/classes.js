"use strict";
// here we create a class
class person1 {
    constructor(n1, n2) {
        this.name = n1;
        this.age = n2;
    }
}
// now create object
const obje1 = new person1("Arpan", 21);
console.log(obje1);
// public  , protected , private . in js protacted bola kichu hoy na 
class customer1 {
    constructor(n1, n2, n3) {
        this.name = n1;
        this.age = n2;
        this.balance = n3;
    }
}
const p1 = new customer1("Arpan", 21, 200);
console.log(p1);
// ar akta cllass banabo
class employe extends customer1 {
    constructor(name, age, balance, salary) {
        super(name, age, balance); // upore je constructor acha oi ta call hoba . ar value asba
        this.salary = salary;
    }
    // ami akta function call korbo
    // geet():void{ // public sob jaygay access hoye jay 
    //     console.log(this.name) 
    // }
    // geet():void{ // private oi class chara anna kothau access hoba na 
    //     console.log(this.age) 
    // }
    geet() {
        console.log(this.balance);
    }
}
const e1 = new employe("darpan", 22, 300, 240);
console.log(e1);
// generic -> template
// T means template , akhana a,b,x ja kichu likhte pare T r jaygay 
// T ai ta denote kore amar input number , string , array ja asba ami say tay return korbo 
function value(a) {
    return a;
}
console.log(value(10));
console.log("arpan");
console.log(true);
console.log([10, 20, 20]);
