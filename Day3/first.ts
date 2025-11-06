interface person {
    name:string,
    age:number,
    balance:number,
    adhar?:number // optional . taii ? mark 
}
const obj:person={
    name:"arpan",
    age:21,
    balance:420
}

interface customers{
    name:string,
    age:number,
    balance:number,
}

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


function greet(a:number):number{ // a: number ata ascha . ar akta number amar return type
    console.log(a);
    return a+4;
}
console.log(greet(10));

function meet(num:string,a:number){ // a: number ata ascha . ar by default void  type . karon ami kichu return korchi na
    console.log(a);
    console.log(num);
}
meet("arpan",10);

// default parameter
function neet(a:string="arpan"){ // function first amni call korechi to arpan print hoba . ar pore parameter dichi to paremeter print korba
    console.log(a);
}
neet();
neet("darpan");

//optional parameter
function gate(a?:string){ // first er ta sanju print korba . ? mark porer ta te kichu nay taii souma print korba
    console.log(a||"souma");
}
gate("sanju")
gate();

// arro function

const sum = (a:number,b:number)=>{
    return a+b;
}
console.log(sum(2,4));

// call back function

function placeorder(order:number,callback:(amount:number)=>void):void{
    const amount:number = order+10;
    callback(amount);
}
placeorder(10,(amount)=>{
    console.log(amount);
})

// rest parameter
function total(...arr:number[]){
    let ans =0;
    arr.forEach((val)=>ans=ans+val);
    console.log(ans);
}
total(1,3,55,6,57,7688,67,8); // akahana total return hoba 


//extend keyword

interface human{
    name:string,
    age:number
}
interface teacher extends human{ // amar teacher r modha ja acha ta humana r modhao acha. taii human thaka nia nilam
    salary:string,
    id:number

}
const obj4:teacher={
    name:"arpan",
    age:21,
    salary:"150 rupya",
    id:101
}