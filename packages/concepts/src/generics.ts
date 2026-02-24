export {};

function identity<T>(arg: T): string {
    return `This is a ${typeof arg} with value: ${arg}`;
}

console.log(identity<string>('Hello, Generics!'));
console.log(identity<number>(42));
console.log(identity<boolean>(true));

function getSomeValue<O, V extends keyof O>(obj: O, key: V): string {
    return `Type was: ${typeof obj[key]} and value: ${obj[key]}`;
}

const myAwesomeObject = {
    foo: 'bar',
    meaning: 42,
    question: true,
};

console.log(getSomeValue(myAwesomeObject, 'foo'));
console.log(getSomeValue(myAwesomeObject, 'meaning'));
console.log(getSomeValue(myAwesomeObject, 'question'));
// console.log(getSomeValue(myAwesomeObject, 'missing')); Compile time error

// Generic interface
interface Repository<T> {
    findById(id: number): T;
    save(entity: T): void;
}

const stringRepository: Repository<string> = {
    findById(id: number) {
        return `${id}`;
    },
    save(entity: string) {
        console.log(`I promise I have saved ${entity}!`);
    },
};

console.log(stringRepository.findById(123));
stringRepository.save('Hello Worlds!');
