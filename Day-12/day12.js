// Day 12: Task Manager
// Concepts: Arrow functions, callbacks, higher-order functions

const tasks = [
    { id: 1, title: "Learn JavaScript", completed: true },
    { id: 2, title: "Practice callbacks", completed: false },
    { id: 3, title: "Build a project", completed: false },
    { id: 4, title: "Push code to GitHub", completed: true }
];

// Display all task titles using forEach and a callback
const showTasks = taskList => {
    taskList.forEach(task => {
        const status = task.completed ? "Done" : "Pending";
        console.log(`${task.id}. ${task.title} - ${status}`);
    });
};

// Filter completed tasks
const getCompletedTasks = taskList =>
    taskList.filter(task => task.completed);

// Filter pending tasks
const getPendingTasks = taskList =>
    taskList.filter(task => !task.completed);

// Count tasks using reduce
const countTasks = taskList =>
    taskList.reduce((total, task) => total + 1, 0);

console.log("=== ALL TASKS ===");
showTasks(tasks);

console.log("\n=== COMPLETED TASKS ===");
console.log(getCompletedTasks(tasks));

console.log("\n=== PENDING TASKS ===");
console.log(getPendingTasks(tasks));

console.log("\nTotal tasks:", countTasks(tasks));
console.log("Completed:", getCompletedTasks(tasks).length);
console.log("Pending:", getPendingTasks(tasks).length);