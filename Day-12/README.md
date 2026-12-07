# Day 12 - Advanced Functions in JavaScript

## 📌 Overview

Day 12 of my JavaScript Learning Journey focuses on arrow functions, callback functions, higher-order functions, and closures.

These concepts are important for writing reusable code and building modern applications with JavaScript, React, and Node.js.

## 🎯 Topics Covered

- Arrow Functions
- Callback Functions
- Higher-Order Functions
- Returning Functions
- Closures
- `map()`, `filter()`, and `reduce()`
- Callback-based Calculator
- Practical Task Manager

## 1. Arrow Functions

Arrow functions provide a concise way to write functions.

```javascript
const multiply = (a, b) => a * b;

console.log(multiply(5, 4));
// Output: 20
```

## 2. Callback Functions

A callback is a function passed as an argument to another function.

```javascript
function process(value, callback) {
    return callback(value);
}

const square = number => number * number;

console.log(process(6, square));
// Output: 36
```

## 3. Higher-Order Functions

A higher-order function accepts another function as an argument or returns a function.

```javascript
const numbers = [2, 4, 6, 8];

const doubled = numbers.map(number => number * 2);
const filtered = numbers.filter(number => number > 5);

console.log(doubled);
// [4, 8, 12, 16]

console.log(filtered);
// [6, 8]
```

## 4. Returning Functions and Closures

A closure allows an inner function to retain access to variables from its surrounding scope.

```javascript
function makeGreeter(greeting) {
    return function (name) {
        return `${greeting}, ${name}!`;
    };
}

const greet = makeGreeter("Hello");

console.log(greet("Tejas"));
// Hello, Tejas!
```

## 5. Using Reduce

The `reduce()` method combines array values into a single result.

```javascript
const products = [
    { price: 100 },
    { price: 250 },
    { price: 150 }
];

const total = products.reduce(
    (sum, product) => sum + product.price,
    0
);

console.log(total);
// 500
```

## 💻 Practice Problems Completed

1. Create an arrow function to multiply two numbers.
2. Use a callback to square a number.
3. Build a calculator using callback functions.
4. Double array values with `map()` and filter values with `filter()`.
5. Create a higher-order function that returns a greeting function.
6. Filter incomplete tasks from a task list.
7. Calculate total product prices using `reduce()`.

## 🛠️ Mini Project - Task Manager

The Day 12 lesson includes a Task Manager that demonstrates:

- Displaying tasks using `forEach()`.
- Filtering completed and pending tasks.
- Counting tasks using `reduce()`.
- Using arrow functions for reusable operations.

## 📂 Project Structure

```text
JavaScript-Learning-Journey/
└── Day-12/
    ├── day12.js
    ├── day12_practice.js
    └── README.md
```

## ▶️ How to Run

Run the main lesson:

```bash
node day12.js
```

Run the practice solutions:

```bash
node day12_practice.js
```

## 📚 Key Learnings

- Write concise functions using arrow syntax.
- Pass functions as arguments through callbacks.
- Understand higher-order functions.
- Return functions and understand closures.
- Process arrays using callback-based methods.
- Build reusable JavaScript logic.

## 📈 Learning Progress

- Day 01–11: Completed
- Day 12: Completed

## 🚀 Next Goal

Day 13 - JavaScript Scope, Hoisting, and Closures in Depth.

---

*Learn consistently. Practice daily. Build real projects.*