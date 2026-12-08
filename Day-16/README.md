# Day 16: ES6 Classes (class, extends, super)

## Overview
Day 16 covers ES6 classes, the modern syntax for creating objects and inheritance in JavaScript. Classes are syntactic sugar over the prototype system learned on Day 15.

## Learning Objectives
- Create classes with `constructor` and methods
- Use getters and setters
- Implement inheritance with `extends` and `super`
- Use `static` methods and properties
- Hide data using private fields (`#`)
- Understand that a class is a function and uses prototypes internally

## Topics Covered
- `class` and `constructor`
- Instance methods (stored on the prototype)
- `extends`, `super()` and `super.method()`
- Method overriding
- `static` methods and properties
- Getters and setters (`get` / `set`)
- Private fields (`#field`)
- Method chaining with `return this`
- Class vs constructor function (Day 15)

## Code Examples
```js
class Person {
  constructor(name) { this.name = name; }
  greet() { console.log(`Hi, I am ${this.name}`); }
}

class Student extends Person {
  constructor(name, course) {
    super(name);
    this.course = course;
  }
  study() { console.log(`${this.name} is studying ${this.course}`); }
}

const s1 = new Student("Tejas", "ECE");
s1.greet(); // Hi, I am Tejas
s1.study(); // Tejas is studying ECE
```

## Practice Problems Completed
1. `Rectangle` class with `area()` and `perimeter()`
2. `Counter` with private `#count` and a getter
3. `Animal` to `Cat` inheritance using `super.speak()`
4. `Temperature` with Kelvin getter and setter
5. `Validator` with static methods and a static counter
6. Day 15 `Person`/`Student` converted from prototypes to classes
7. `ShoppingCart` using `find`, `filter` and `reduce`

## Mini-Project: Library Management System
- `Book` class with a static counter (`Book.totalBooks`)
- `Library` class with a private `#books` array
- Features: add, issue, return and show available books
- Handles errors: book not found, already issued, invalid return

```
Added: Clean Code
Issued: Clean Code
Already issued: Clean Code
Not found: Python Crash Course
Total books created: 3
```

## Project Folder Structure
```text
Day-16/
├── day16.js
├── day16_practice.js
└── README.md
```

## How to Run
```bash
cd Day-16
node day16.js
node day16_practice.js
```

## Key Learnings
- A class is a function, and its methods live on `Class.prototype`.
- `super()` must be called before using `this` in a child constructor.
- Calling a class without `new` throws a `TypeError`.
- Private fields (`#x`) can only be accessed inside the class.
- Getters/setters look like properties but run functions.
- `static` members belong to the class, not to instances.
- Methods passed as callbacks lose `this`; use `bind` or an arrow wrapper.

## Learning Progress
- Day 01 to Day 14: Fundamentals, arrays, objects, strings, functions, closures, `this`
- Day 15: Prototypes and prototypal inheritance
- Day 16: ES6 Classes (completed)

## Next Learning Goal
**Day 17: Asynchronous JavaScript** (callbacks, the event loop and an introduction to Promises).

