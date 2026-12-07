// Day 11: Student Profile Manager

let student = {
    name: "Tejas",
    branch: "ECE",
    year: 2,
    skills: ["JavaScript", "Python", "C++"]
};

// Object destructuring
let { name, branch, year, skills } = student;

console.log("===== STUDENT PROFILE =====");
console.log("Name:", name);
console.log("Branch:", branch);
console.log("Year:", year);
console.log("Skills:", skills);

// Spread: add a new skill without changing the original array
let updatedSkills = [...skills, "HTML", "CSS"];

console.log("\nUpdated Skills:", updatedSkills);
console.log("Original Skills:", skills);

// Rest: calculate the total of any number of marks
function calculateTotal(...marks) {
    return marks.reduce((total, mark) => total + mark, 0);
}

console.log("\nTotal Marks:", calculateTotal(80, 85, 90));

// Default parameter
function displayStatus(status = "Learning") {
    console.log("Current Status:", status);
}

displayStatus();
displayStatus("Project Building");