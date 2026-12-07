// Day 11 - Practice Solutions
// Topics: Destructuring, Spread, Rest, Default Parameters

// Problem 1: Array Destructuring
let numbers = [10, 20, 30, 40];

let [first, , third] = numbers;

console.log("Problem 1: Array Destructuring");
console.log("First:", first);
console.log("Third:", third);
// Output: First: 10, Third: 30


// Problem 2: Object Destructuring
let student = {
    name: "Rahul",
    marks: 75
};

let { name, marks } = student;

console.log("\nProblem 2: Object Destructuring");
console.log("Name:", name);
console.log("Marks:", marks);
// Output: Name: Rahul, Marks: 75


// Problem 3: Copy an Array Using Spread
let original = [1, 2, 3];

let copy = [...original];
copy.push(4);

console.log("\nProblem 3: Spread Operator");
console.log("Original:", original);
console.log("Copy:", copy);
// Original: [1, 2, 3]
// Copy: [1, 2, 3, 4]


// Problem 4: Merge Objects Using Spread
let personal = {
    name: "Tejas"
};

let education = {
    branch: "ECE"
};

let profile = { ...personal, ...education };

console.log("\nProblem 4: Merge Objects");
console.log(profile);
// { name: 'Tejas', branch: 'ECE' }


// Problem 5: Sum Using Rest Parameters
function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log("\nProblem 5: Sum");
console.log(sum(10, 20, 30));       // 60
console.log(sum(5, 15, 25, 35));    // 80
console.log(sum());                 // 0


// Problem 6: Introduce Function Using Rest
function introduce(name, ...skills) {
    console.log("\nProblem 6: Introduce");
    console.log("Name:", name);
    console.log("Skills:", skills);
}

introduce("Tejas", "JavaScript", "Python", "C++");

// Output:
// Name: Tejas
// Skills: [ 'JavaScript', 'Python', 'C++' ]


// Problem 7: Default Parameters
function greet(name = "Student") {
    console.log("Hello, " + name + "!");
}

console.log("\nProblem 7: Default Parameters");
greet("Tejas"); // Hello, Tejas!
greet();        // Hello, Student!