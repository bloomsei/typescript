export {};

enum Direction {
    UP,
    DOWN,
    LEFT,
    RIGHT,
}

console.log(`Going ${Direction.DOWN}`);

enum LogLevel {
    Debug = 'DEBUG',
    Info = 'INFO',
    Error = 'ERROR',
}

console.log(`${LogLevel.Error}: Omg it exploded`);
