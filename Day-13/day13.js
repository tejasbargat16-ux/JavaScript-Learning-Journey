// Day 13: Counter with Private State
// Topics: Scope, Hoisting, Closures

function createCounter(start = 0) {
    let count = start;

    return {
        increment: () => ++count,

        decrement: () => --count,

        reset: () => {
            count = start;
            return count;
        },

        getValue: () => count
    };
}

const counter = createCounter(10);

console.log("Initial:", counter.getValue());
console.log("Increment:", counter.increment());
console.log("Increment:", counter.increment());
console.log("Decrement:", counter.decrement());
console.log("Reset:", counter.reset());
console.log("Final:", counter.getValue());