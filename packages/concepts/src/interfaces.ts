export { User };

// Any object of right shape matches the interface, does not have to explicitly implement it
interface User {
    id: number;
    name: string;
    email?: string; // Optional property
    readonly createdAt: Date; // Readonly property
    getProfile(): string; // Method signature
}

class Elayne implements User {
    readonly createdAt: Date;

    constructor(
        public id: number,
        public name: string,
    ) {
        this.createdAt = new Date();
    }

    getProfile(): string {
        return `User: ${this.name}`;
    }
}

const elayne: User = new Elayne(1, 'Queen');
console.log(elayne.getProfile());

// Interface used directly with an object literal
const princess: User = {
    id: 2,
    name: 'Princess',
    createdAt: new Date(),
    getProfile() {
        return `This is ${this.name}`;
    },
};
console.log(princess.getProfile());
