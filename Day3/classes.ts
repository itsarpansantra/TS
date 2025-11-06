// here we create a class
class person1{
    name:string;
    age:number;

    constructor(n1:string,n2:number){
        this.name = n1;
        this.age =n2; 
    }
}

// now create object
const obje1 = new person1("Arpan",21);
console.log(obje1);


// public  , protected , private . in js protacted bola kichu hoy na 

class customer1{
    public name:string; // class r bairao access korta parbo
    private age:number; // class r baira access korta parbo na 
    protected balance:number; // class r baira access kort parbo na 

    constructor(n1:string,n2:number,n3:number){
        this.name = n1;
        this.age =n2; 
        this.balance = n3;
    }
}

const p1 = new customer1("Arpan",21,200);
console.log(p1);

// ar akta cllass banabo
class employe extends customer1{
    salary:number;

    constructor(name:string,age:number,balance:number,salary:number){
        super(name,age ,balance) // upore je constructor acha oi ta call hoba . ar value asba
        this.salary =salary;
    }
    // ami akta function call korbo
    // geet():void{ // public sob jaygay access hoye jay 
    //     console.log(this.name) 
    // }

    // geet():void{ // private oi class chara anna kothau access hoba na 
    //     console.log(this.age) 
    // }

    geet():void{ // protected nijer child class chara baira kothau access hoy na  
        console.log(this.balance) 
    }
}
const e1 = new employe("darpan",22,300,240)
console.log(e1)

// generic -> template
// T means template , akhana a,b,x ja kichu likhte pare T r jaygay 
// T ai ta denote kore amar input number , string , array ja asba ami say tay return korbo 

function value<T>(a:T):T{
    return a;
}
console.log(value(10));
console.log("arpan");
console.log(true);
console.log([10,20,20]);

// use on interface

interface av<T>{
    name:string,
    age:number,
    addhar:T
}
// T may be string , number . jata likhbo seta ami object bola debo
const obj10:av<Number> = {
    name:"arpan",
    age:32,
    addhar:238447
}