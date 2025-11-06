let num:number=20;

let money; // any 
money = 20;

money ="arpan";

let val2 :unknown;
val2 = 20;
val2 = "arpan";
// atao kono problem hoy na . problem kono function use korla hoy . 
// tar aga val2 k bola dita hoba ata string na number
// atay any ar unknown diiference

console.log(money.toUpperCase()); // easyly function kaj korba 
// but unknown ar khatra kaj korba na 

if(typeof val2 ==="string") // ata aga declare korta hoba nahola error diba
    console.log(val2.toUpperCase());


// non premitive datatype

// array
let arr:number[] = [1,2,3];
let arr2 = [1,4,5,6];
let arr3 = [1,"arpan",2,"darpan","swapan",5];
// ai gulo te kono error mare na 
// arr3.push(true) . error show korba
// ata solve hoba 
let arr4 : (number|string|boolean)[]=[1,"arpan",true];


// now object
// inline
let obj1 :{name:string,age:number,gender:string} ={
    name:"arpan",
    age :21,
    gender:"Male"
}

// ai rkom likhte pare

let person :{name:string,age:number,balance:number}

person ={
    name:"arpan",
    age :21,
    balance:20
};

// alices

type customer ={
    name:string,
    age:number,
    balance:number
}

let c1:customer={
    name:"arpan",
    age :21,
    balance:20
}
// using on interface 
interface admin {
    name:string,
    age:number,
    position:string
}
// interface k multiple time nita pare . aka marge kore deba 
interface admin{
    id:number
}

let obj3:admin={
    name:"arpan",
    age :21,
    position:"manager",
    id:210
}