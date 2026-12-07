// Day 12 - Practice Solutions
// Topics: Arrow Functions, Callbacks, Higher-Order Functions

// Problem 1: Arrow function to multiply two numbers
const multiply = (a, b) => a * b;

console.log("Problem 1:", multiply(5, 4));
// Output: 20


// Problem 2: Callback function to square a number
function process(value, callback) {
    return callback(value);
}

const square = number => number * number;

console.log("Problem 2:", process(6, square));
// Output: 36


// Problem 3: Calculator using callbacks
function calculate(a, b, operation) {
    return operation(a, b);
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiplyNumbers = (a, b) => a * b;

console.log("Problem 3 - Addition:", calculate(10, 5, add));
// 15

console.log("Problem 3 - Subtraction:", calculate(10, 5, subtract));
// 5

console.log("Problem 3 - Multiplication:",
    calculate(10, 5, multiplyNumbers));
// 50


// Problem 4: map() and filter()
const numbers = [2, 4, 6, 8];

const doubled = numbers.map(number => number * 2);
const greaterThanFive = numbers.filter(number => number > 5);

console.log("Problem 4 - Doubled:", doubled);
// [4, 8, 12, 16]

console.log("Problem 4 - Greater than 5:", greaterThanFive);
// [6, 8]


// Problem 5: Higher-order function returning a function
function makeGreeter(greeting) {
    return function (name) {
        return `${greeting}, ${name}!`;
    };
}

const sayHello = makeGreeter("Hello");
const sayWelcome = makeGreeter("Welcome");

console.log("Problem 5:", sayHello("Tejas"));
// Hello, Tejas!

console.log("Problem 5:", sayWelcome("Rahul"));
// Welcome, Rahul!


// Problem 6: Filter incomplete tasks
const tasks = [
    { title: "Learn JavaScript", completed: true },
    { title: "Practice callbacks", completed: false },
    { title: "Build a project", completed: false },
    { title: "Push to GitHub", completed: true }
];

const incompleteTasks = tasks.filter(task => !task.completed);

console.log("Problem 6 - Incomplete Tasks:");
console.log(incompleteTasks);

// Expected task titles:
// Practice callbacks
// Build a project


// Problem 7: Calculate total price using reduce()
const products = [
    { price: 100 },
    { price: 250 },
    { price: 150 }
];

const totalPrice = products.reduce(
    (total, product) => total + product.price,
    0
);

console.log("Problem 7 - Total Price:", totalPrice);
// Output: 500