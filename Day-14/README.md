# Day 14 - JavaScript this, call(), apply() & bind()

## 📌 Overview

Day 14 of my JavaScript Learning Journey focuses on the `this` keyword and the methods `call()`, `apply()`, and `bind()`.

These concepts help understand function execution context, object methods, method borrowing, and function binding in JavaScript.

## 🎯 Topics Covered

- `this` Keyword
- `this` in Object Methods
- `this` in Regular Functions
- `this` in Arrow Functions
- `call()` Method
- `apply()` Method
- `bind()` Method
- Method Borrowing
- Function Execution Context

## 1. Understanding this

The `this` keyword refers to the value determined by how a function is called.

```javascript
const student = {
    name: "Tejas",

    display: function () {
        console.log(this.name);
    }
};

student.display();

// Output: Tejas
```

## 2. this in Regular Functions

In strict mode, a regular function called without an explicit receiver has `this` equal to `undefined`.

```javascript
"use strict";

function showThis() {
    console.log(this);
}

showThis();

// Output: undefined
```

## 3. this in Arrow Functions

Arrow functions inherit `this` from their surrounding lexical scope.

```javascript
const person = {
    name: "Tejas",

    display: function () {
        const showName = () => {
            console.log(this.name);
        };

        showName();
    }
};

person.display();

// Output: Tejas
```

## 4. call() Method

The `call()` method invokes a function immediately with a specified `this` value and individually supplied arguments.

```javascript
function introduce(city, branch) {
    console.log(this.name);
    console.log(city);
    console.log(branch);
}

const student = {
    name: "Tejas"
};

introduce.call(student, "Nagpur", "ECE");
```

## 5. apply() Method

The `apply()` method invokes a function immediately with a specified `this` value and an array of arguments.

```javascript
function calculate(a, b, c) {
    return a + b + c;
}

const numbers = [10, 20, 30];

console.log(calculate.apply(null, numbers));

// Output: 60
```

## 6. bind() Method

The `bind()` method returns a new function with a fixed `this` value. It does not execute the function immediately.

```javascript
function welcome() {
    console.log("Welcome", this.name);
}

const employee = {
    name: "Tejas"
};

const boundFunction = welcome.bind(employee);

boundFunction();

// Output: Welcome Tejas
```

## 7. Difference Between call(), apply(), and bind()

| Method | Execution | Arguments |
|---|---|---|
| call() | Immediately | Individually |
| apply() | Immediately | Array |
| bind() | Returns a new function | Individually |

## 8. Method Borrowing

Method borrowing allows one object to use a method belonging to another object.

```javascript
const person1 = {
    name: "Tejas",

    display: function () {
        console.log("My name is", this.name);
    }
};

const person2 = {
    name: "Rahul"
};

person1.display();
person1.display.call(person2);

// Output:
// My name is Tejas
// My name is Rahul
```

## 💻 Practice Problems Completed

1. Create an object method using `this`.
2. Understand `this` in a regular function.
3. Access lexical `this` inside an arrow function.
4. Use `call()` with two different objects.
5. Calculate a total using `apply()`.
6. Bind an employee object using `bind()`.
7. Demonstrate method borrowing.

## 🛠️ Mini Project - Employee Management System

Created an Employee Management System demonstrating:

- Employee information using object methods.
- Method borrowing with `call()`.
- Bonus calculation using `apply()`.
- Function binding using `bind()`.

## 📂 Project Structure

```text
JavaScript-Learning-Journey/
└── Day-14/
    ├── day14.js
    ├── day14_practice.js
    └── README.md
```

## ▶️ How to Run

Run the main lesson:

```bash
node day14.js
```

Run the practice solutions:

```bash
node day14_practice.js
```

## 📚 Key Learnings

- Understand how JavaScript determines `this`.
- Differentiate regular functions and arrow functions.
- Control function execution context using `call()`.
- Pass arguments as an array using `apply()`.
- Create functions with a fixed `this` using `bind()`.
- Reuse object methods through method borrowing.

## 📈 Learning Progress

- Day 01–13: Completed
- Day 14: Completed

## 🚀 Next Goal

Day 15 - JavaScript Prototypes and Prototypal Inheritance.

---

*Learn the fundamentals. Understand the logic. Build something real.*
