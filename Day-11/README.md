# Day 11 - Modern JavaScript Concepts

## 📌 Overview

Day 11 of my JavaScript Learning Journey focuses on modern JavaScript concepts, including destructuring, spread operators, rest parameters, and default parameters.

These concepts help write cleaner, reusable, and more maintainable JavaScript code.

## 🎯 Topics Covered

- Array Destructuring
- Object Destructuring
- Spread Operator (`...`)
- Rest Parameters (`...`)
- Default Parameters
- Copying Arrays
- Merging Objects
- Using `reduce()` with Rest Parameters

## 1. Array Destructuring

Array destructuring allows us to extract values from an array and assign them to variables.

```javascript
let numbers = [10, 20, 30, 40];

let [first, , third] = numbers;

console.log(first); // 10
console.log(third); // 30
```

## 2. Object Destructuring

Object destructuring extracts properties from an object using their property names.

```javascript
let student = {
    name: "Rahul",
    marks: 75
};

let { name, marks } = student;

console.log(name);  // Rahul
console.log(marks); // 75
```

## 3. Spread Operator

The spread operator expands elements from an array or properties from an object.

### Copying an Array

```javascript
let original = [1, 2, 3];
let copy = [...original];

copy.push(4);

console.log(original); // [1, 2, 3]
console.log(copy);     // [1, 2, 3, 4]
```

### Merging Objects

```javascript
let personal = {
    name: "Tejas"
};

let education = {
    branch: "ECE"
};

let profile = { ...personal, ...education };

console.log(profile);
```

Output:

```text
{ name: 'Tejas', branch: 'ECE' }
```

## 4. Rest Parameters

Rest parameters collect multiple function arguments into an array.

```javascript
function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log(sum(10, 20, 30));    // 60
console.log(sum(5, 15, 25, 35)); // 80
```

## 5. Default Parameters

Default parameters provide a fallback value when an argument is omitted or `undefined`.

```javascript
function greet(name = "Student") {
    console.log("Hello, " + name + "!");
}

greet("Tejas"); // Hello, Tejas!
greet();        // Hello, Student!
```

## 6. Spread vs Rest

| Spread Operator | Rest Parameters |
|---|---|
| Expands elements or properties | Collects values into an array |
| Used when copying or combining arrays | Used in function parameters |
| Example: `[...first, ...second]` | Example: `function sum(...numbers)` |

## 💻 Practice Problems Completed

1. Extract array values using destructuring.
2. Extract object properties using destructuring.
3. Copy an array using the spread operator.
4. Merge objects using spread.
5. Calculate a sum using rest parameters.
6. Create an introduction function with multiple skills.
7. Use default parameters in a greeting function.

## 🛠️ Mini Project - Student Profile Manager

Created a Student Profile Manager demonstrating:

- Object destructuring to extract student details.
- Spread syntax to add skills without modifying the original array.
- Rest parameters to calculate total marks.
- Default parameters to display a status.

## 📂 Project Structure

```text
JavaScript-Learning-Journey/
└── Day-11/
    ├── day11.js
    ├── day11_practice.js
    └── README.md
```

## ▶️ How to Run

Run the main lesson:

```bash
node day11.js
```

Run the practice solutions:

```bash
node day11_practice.js
```

## 📚 Key Learnings

- Extract values from arrays and objects efficiently.
- Copy arrays without directly modifying the original array.
- Combine objects using spread syntax.
- Accept variable numbers of function arguments.
- Use default values in function parameters.
- Write cleaner and more reusable JavaScript code.

## 📈 Learning Progress

- Day 01–10: Completed
- Day 11: Completed

**Next Goal:** Day 12 - JavaScript ES6+ Concepts and Advanced Functions.

---

*Consistency is the key to mastering JavaScript, one day at a time.*
