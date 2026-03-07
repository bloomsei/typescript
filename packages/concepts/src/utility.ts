export {};

import { User } from './interfaces';

const partialUser: Partial<User> = {
    name: 'Elayne',
};

console.log(partialUser);

const user: Required<User> = {
    name: 'Obi',
    id: 12,
    createdAt: new Date(),
    email: 'obi@wan.kenobi',
    getProfile: () => 'You are my only hope!',
};

console.log(user.getProfile());

const pickyUser: Pick<User, 'id' | 'name'> = {
    name: 'Douglas Adams',
    id: 42,
};

console.log(pickyUser);

const ommitedUser: Omit<User, 'createdAt' | 'getProfile'> = {
    name: 'Princess',
    id: 99,
};

console.log(ommitedUser);

const record: Record<string, number> = {
    test: 2,
};

console.log(record);

const finalUser: Readonly<User> = {
    name: 'Safe',
    id: 2,
    createdAt: new Date(),
    getProfile: () => "Can't touch this!",
};

console.log(finalUser);

// finalUser.id = 2; Won't work, readonly
