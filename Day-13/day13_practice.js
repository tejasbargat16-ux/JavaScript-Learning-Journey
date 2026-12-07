// Day 13 - Practice Solutions
// Topics: Scope, Hoisting, Temporal Dead Zone, Closures

// Problem 1: Block Scope
console.log("Problem 1: Block Scope");

if (true) {
    let message = "Inside the block";
    console.log(message);
}

// message is not accessible outside the if block.
// Uncommenting the next line causes a ReferenceError.
// console.log(message);


// Problem 2: Function Scope
console.log("\nProblem 2: Function Scope");

function showMarks() {
    let marks = 85;
    console.log("Marks inside function:", marks);
}

showMarks();

// marks is not accessible outside showMarks().
// Uncommenting the next line causes a ReferenceError.
// console.log(marks);


// Problem 3: var Hoisting
console.log("\nProblem 3: var Hoisting");

console.log("Value before assignment:", value);

var value = 10;

console.log("Value after assignment:", value);

// Output:
// Value before assignment: undefined
// Value after assignment: 10


// Problem 4: Temporal Dead Zone
console.log("\nProblem 4: Temporal Dead Zone");

try {
    console.log(points);
    let points = 50;
} catch (error) {
    console.log(error.name); // ReferenceError
}

console.log("Execution continues after the catch block.");


// Problem 5: Function Declaration Hoisting
console.log("\nProblem 5: Function Hoisting");

greet();

function greet() {
    console.log("Hello, JavaScript!");
}

// Output:
// Hello, JavaScript!


// Problem 6: Closure Counter
console.log("\nProblem 6: Closure Counter");

function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3


// Problem 7: Private Score Tracker
console.log("\nProblem 7: Private Score Tracker");

function createScoreTracker() {
    let score = 0;

    return {
        addPoints(points) {
            if (points > 0) {
                score += points;
            }

            return score;
        },

        getScore() {
            return score;
        }
    };
}

const tracker = createScoreTracker();

console.log("Initial score:", tracker.getScore()); // 0
console.log("After adding 10:", tracker.addPoints(10)); // 10
console.log("After adding 25:", tracker.addPoints(25)); // 35
console.log("Final score:", tracker.getScore()); // 35