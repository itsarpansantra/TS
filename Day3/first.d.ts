interface person {
    name: string;
    age: number;
    balance: number;
    adhar?: number;
}
declare const obj: person;
interface customers {
    name: string;
    age: number;
    balance: number;
}
declare function greet(a: number): number;
declare function meet(num: string, a: number): void;
declare function neet(a?: string): void;
declare function gate(a?: string): void;
declare const sum: (a: number, b: number) => number;
declare function placeorder(order: number, callback: (amount: number) => void): void;
declare function total(...arr: number[]): void;
interface human {
    name: string;
    age: number;
}
interface teacher extends human {
    salary: string;
    id: number;
}
declare const obj4: teacher;
