export {};

function process(value: number | string) {
    if (typeof value === 'string') {
        return value.toLocaleUpperCase();
    }
    return value.toFixed(2);
}

console.log(process('hello'));
console.log(process(4.222222));

interface Success {
    kind: 'success';
    data: string;
}
interface Failure {
    kind: 'failure';
    error: Error;
}
type Result = Success | Failure;

function handle(result: Result) {
    switch (result.kind) {
        case 'success':
            return result.data;
        case 'failure':
            return result.error.message;
    }
}

console.log(handle({ kind: 'success', data: 'zzzzzzz' }));
console.log(handle({ kind: 'failure', error: new Error('OMG!') }));

// Type assertions
const input = document.getElementById('name') as HTMLInputElement;
const input2 = <HTMLInputElement>document.getElementById('name');

console.log(input);
console.log(input2);
