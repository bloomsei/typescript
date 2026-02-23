export {};

function greet(name: string, loud?: boolean): string {
    if (loud) {
        return `HELLO, ${name.toUpperCase()}`;
    }
    return `Hello, ${name}`;
}

console.log(greet('Elayne')); 
console.log(greet('Elayne', true));

// Arrow functions
const sum = (x: number, y: number): number => x + y;

console.log(sum(2, 3));

// Function type
type Operation  = (a: number, b: number) => number;

const multiply: Operation = (a, b) => a * b;
console.log(multiply(4, 5));

const mySum: Operation = sum;;
console.log(mySum(4, 5));

