# Day 13 - Scope, Hoisting & Closures

## 📌 Overview

Day 13 of my JavaScript Learning Journey focuses on scope, hoisting, the Temporal Dead Zone (TDZ), and closures.

These concepts explain how JavaScript manages variables, processes declarations, and preserves access to variables across function calls.

## 🎯 Topics Covered

- Global Scope
- Function Scope
- Block Scope
- `var`, `let`, and `const`
- Variable Hoisting
- Function Declaration Hoisting
- Temporal Dead Zone (TDZ)
- Closures
- Private State Management

## 1. Global Scope

Variables declared outside functions and blocks can be accessible throughout their relevant scope.

```javascript
const appName = "Nexus AI";

function showApp() {
    console.log(appName);
}

showApp();
// Nexus AI
```

## 2. Function Scope

Variables declared inside a function are accessible within that function and its nested scopes.

```javascript
function calculate() {
    let marks = 85;
    console.log(marks);
}

calculate();
// 85
```

The `marks` variable cannot be accessed outside the function.

## 3. Block Scope

Variables declared using `let` and `const` are limited to their enclosing block.

```javascript
if (true) {
    let age = 19;
    const branch = "ECE";

    console.log(age);
    console.log(branch);
}
```

## 4. Hoisting

Hoisting describes how JavaScript processes declarations during scope setup.

### var Hoisting

```javascript
console.log(value);

var value = 10;

// undefined
```

The declaration is processed before execution, but the assignment remains at its original position.

### let and const

Accessing a `let` or `const` variable before initialization results in a `ReferenceError`.

```javascript
// console.log(points); // ReferenceError

let points = 50;
console.log(points); // 50
```

### Function Declaration Hoisting

```javascript
greet();

function greet() {
    console.log("Hello, JavaScript!");
}
```

Output:

```text
Hello, JavaScript!
```

## 5. Temporal Dead Zone

The Temporal Dead Zone is the period between entering a scope and initializing a `let` or `const` variable declared in that scope.

```javascript
try {
    console.log(score);
    let score = 100;
} catch (error) {
    console.log(error.name);
}

// ReferenceError
```

## 6. Closures

A closure allows an inner function to retain access to variables from its surrounding lexical scope.

```javascript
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
```

## 7. Private State Management

Closures can help manage state without exposing the internal variable directly.

```javascript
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

tracker.addPoints(10);
tracker.addPoints(25);

console.log(tracker.getScore());
// 35
```

## 💻 Practice Problems Completed

1. Demonstrate block scope.
2. Demonstrate function scope.
3. Understand `var` hoisting.
4. Demonstrate the Temporal Dead Zone.
5. Test function declaration hoisting.
6. Create a closure-based counter.
7. Build a private score tracker.

## 🛠️ Mini Project - Counter with Private State

The main lesson includes a counter that supports:

- Incrementing the counter.
- Decrementing the counter.
- Reading the current value.
- Resetting the counter.
- Keeping the internal count accessible only through its methods.

## 📂 Project Structure

```text
JavaScript-Learning-Journey/
└── Day-13/
    ├── day13.js
    ├── day13_practice.js
    └── README.md
```

## ▶️ How to Run

Run the main lesson:

```bash
node day13.js
```

Run the practice solutions:

```bash
node day13_practice.js
```

## 📚 Key Learnings

- Scope controls where variables can be accessed.
- `var` is function-scoped, while `let` and `const` are block-scoped.
- Accessing a lexical variable before initialization causes a `ReferenceError`.
- Function declarations can be called before their declarations appear.
- Closures retain access to variables in their surrounding lexical scope.
- Closures can be used to manage private state.

## 📈 Learning Progress

- Day 01–12: Completed
- Day 13: Completed

## 🚀 Next Goal

Day 14 - JavaScript `this`, Call, Apply, and Bind.

---

*Consistency builds skill. Practice makes concepts permanent.*
