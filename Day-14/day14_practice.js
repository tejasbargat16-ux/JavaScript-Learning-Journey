// Day 14 - Practice Solutions
// Topics: this, call(), apply(), bind(), Method Borrowing

"use strict";

// Problem 1: Object Method and this
console.log("Problem 1: Object Method");

const student = {
    name: "Tejas",
    age: 19,

    display: function () {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
};

student.display();

// Expected:
// Name: Tejas
// Age: 19


// Problem 2: Regular Function and this
console.log("\nProblem 2: Regular Function");

function showThis() {
    console.log("Regular function this:", this);
}

showThis();

// Expected:
// undefined
// Because strict mode is enabled and this is not explicitly provided.


// Problem 3: Arrow Function and Lexical this
console.log("\nProblem 3: Arrow Function");

const person = {
    name: "Tejas",

    display: function () {
        const showName = () => {
            console.log("Name:", this.name);
        };

        showName();
    }
};

person.display();

// Expected:
// Name: Tejas


// Problem 4: call() Method
console.log("\nProblem 4: call()");

function introduce(city, branch) {
    console.log(`${this.name} lives in ${city}`);
    console.log(`Branch: ${branch}`);
}

const person1 = {
    name: "Tejas"
};

const person2 = {
    name: "Rahul"
};

introduce.call(person1, "Nagpur", "ECE");
introduce.call(person2, "Pune", "CSE");

// Expected:
// Tejas lives in Nagpur
// Branch: ECE
// Rahul lives in Pune
// Branch: CSE


// Problem 5: apply() Method
console.log("\nProblem 5: apply()");

function calculateTotal(a, b, c) {
    return a + b + c;
}

const numbers = [10, 20, 30];

const total = calculateTotal.apply(null, numbers);

console.log("Total:", total);

// Expected:
// Total: 60


// Problem 6: bind() Method
console.log("\nProblem 6: bind()");

function displayEmployee() {
    console.log("Employee:", this.name);
}

const employee = {
    name: "Tejas"
};

const boundEmployee = displayEmployee.bind(employee);

boundEmployee();

// Expected:
// Employee: Tejas


// Problem 7: Method Borrowing
console.log("\nProblem 7: Method Borrowing");

const firstObject = {
    name: "Tejas",

    display: function () {s
        console.log("My name is", this.name);
    }
};

const secondObject = {
    name: "Rahul"
};

firstObject.display();
firstObject.display.call(secondObject);

// Expected:
// My name is Tejas
// My name is Rahul