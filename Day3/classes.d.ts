declare class person1 {
    name: string;
    age: number;
    constructor(n1: string, n2: number);
}
declare const obje1: person1;
declare class customer1 {
    name: string;
    private age;
    protected balance: number;
    constructor(n1: string, n2: number, n3: number);
}
declare const p1: customer1;
declare class employe extends customer1 {
    salary: number;
    constructor(name: string, age: number, balance: number, salary: number);
    geet(): void;
}
declare const e1: employe;
declare function value<T>(a: T): T;
