// Day 14 - Employee Management System
// Concepts: this, call(), apply(), bind()

const employee = {
    name: "Tejas",
    role: "Software Developer",
    salary: 50000,

    displayDetails: function () {
        console.log("Employee Name:", this.name);
        console.log("Role:", this.role);
        console.log("Salary:", this.salary);
    }
};

const manager = {
    name: "Rahul",
    role: "Project Manager",
    salary: 75000
};

// 1. Normal method call
console.log("=== Employee Details ===");
employee.displayDetails();

// 2. Method borrowing using call()
console.log("\n=== Manager Details Using call() ===");
employee.displayDetails.call(manager);

// 3. Function using apply()
function calculateBonus(rate, extra) {
    return this.salary * rate + extra;
}

console.log("\n=== Bonus Calculation ===");

const bonus = calculateBonus.apply(employee, [0.10, 2000]);

console.log("Employee Bonus:", bonus);

// 4. Bind a function
function welcome() {
    console.log("\nWelcome,", this.name);
}

const employeeWelcome = welcome.bind(employee);

employeeWelcome();