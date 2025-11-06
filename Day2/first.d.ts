declare let num: number;
declare let money: any;
declare let val2: unknown;
declare let arr: number[];
declare let arr2: number[];
declare let arr3: (string | number)[];
declare let arr4: (number | string | boolean)[];
declare let obj1: {
    name: string;
    age: number;
    gender: string;
};
declare let person: {
    name: string;
    age: number;
    balance: number;
};
type customer = {
    name: string;
    age: number;
    balance: number;
};
declare let c1: customer;
interface admin {
    name: string;
    age: number;
    position: string;
}
interface admin {
    id: number;
}
declare let obj3: admin;
