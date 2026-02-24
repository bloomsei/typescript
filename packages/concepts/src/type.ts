export {};

// Union Literal Type
type Status = 'active' | 'inactive' | 'pending';

const myStatus: Status = 'active'; // Valid, will be checked by compiler
console.log(myStatus);

type Response<T> = {
    status: Status;
    data: T;
    error?: string;
};

const successfulResponse: Response<{ id: number; name: string }> = {
    status: 'active',
    data: { id: 1, name: 'Elayne' },
};
console.log(`We got: ${successfulResponse.data.name}`);

type TimedResponse<T> = Response<T> & { timestamp: Date };

const timedResponse: TimedResponse<{ id: number; name: string }> = {
    status: 'pending',
    data: { id: 2, name: 'Princess' },
    timestamp: new Date(),
};
console.log(`Response received at ${timedResponse.timestamp.toISOString()}`);
