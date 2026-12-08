// ===== Day 16 Practice: ES6 Classes =====

// ---------- Problem 1: Rectangle ----------
console.log("--- Problem 1 ---");
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
  perimeter() {
    return 2 * (this.width + this.height);
  }
}
const rect = new Rectangle(5, 3);
console.log("Area:", rect.area());
console.log("Perimeter:", rect.perimeter());
// Output:
// Area: 15
// Perimeter: 16

// ---------- Problem 2: Counter with private #count ----------
console.log("--- Problem 2 ---");
class Counter {
  #count = 0; // private, bahar se direct change nahi hoga

  increment() {
    this.#count++;
    return this; // chaining
  }
  decrement() {
    if (this.#count > 0) {
      this.#count--;
    } else {
      console.log("Count already 0"); // zero se neeche nahi jaane dena
    }
    return this;
  }
  get value() {
    return this.#count;
  }
}
const counter = new Counter();
counter.increment().increment().increment();
console.log(counter.value);
counter.decrement();
console.log(counter.value);
counter.decrement().decrement();
console.log(counter.value);
counter.decrement(); // already 0
console.log(counter.value);
// Output:
// 3
// 2
// 0
// Count already 0
// 0

// ---------- Problem 3: Animal -> Cat with super.speak() ----------
console.log("--- Problem 3 ---");
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} makes a sound`);
  }
}
class Cat extends Animal {
  // constructor nahi likha to JS default constructor khud banata hai
  // jo saare arguments super() ko pass kar deta hai
  speak() {
    super.speak(); // parent ka method
    console.log(`${this.name} says: Meow!`);
  }
}
const cat = new Cat("Kitty");
cat.speak();
// Output:
// Kitty makes a sound
// Kitty says: Meow!

// ---------- Problem 4: Temperature with kelvin getter/setter ----------
console.log("--- Problem 4 ---");
class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }
  get kelvin() {
    return this.celsius + 273.15;
  }
  set kelvin(k) {
    this.celsius = k - 273.15;
  }
}
const temp = new Temperature(25);
console.log("Kelvin:", temp.kelvin.toFixed(2)); // toFixed decimal ke float errors se bachata hai
temp.kelvin = 300; // setter chalega
console.log("Celsius:", temp.celsius.toFixed(2));
// Output:
// Kelvin: 298.15
// Celsius: 26.85

// ---------- Problem 5: Validator with static methods + counter ----------
console.log("--- Problem 5 ---");
class Validator {
  static checks = 0; // class level counter

  static isEven(n) {
    Validator.checks++;
    return n % 2 === 0;
  }
  static isPositive(n) {
    Validator.checks++;
    return n > 0;
  }
}
console.log(Validator.isEven(4));
console.log(Validator.isEven(7));
console.log(Validator.isPositive(-5));
console.log("Total checks:", Validator.checks);
// Output:
// true
// false
// false
// Total checks: 3

// ---------- Problem 6: Day 15 Person/Student ko class mein convert ----------
console.log("--- Problem 6 ---");
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    console.log(`Hi, I am ${this.name}`);
  }
}
class Student extends Person {
  constructor(name, course) {
    super(name);
    this.course = course;
  }
  study() {
    console.log(`${this.name} is studying ${this.course}`);
  }
}
const s1 = new Student("Tejas", "ECE");
s1.greet();
s1.study();
console.log(Object.getPrototypeOf(s1) === Student.prototype);
console.log(Object.getPrototypeOf(Student.prototype) === Person.prototype);
console.log(Object.getPrototypeOf(Person.prototype) === Object.prototype);
console.log(s1 instanceof Person);
// Bonus: class ke static members bhi inherit hote hain
console.log(Object.getPrototypeOf(Student) === Person);
// Output:
// Hi, I am Tejas
// Tejas is studying ECE
// true
// true
// true
// true
// true

// ---------- Problem 7: ShoppingCart ----------
console.log("--- Problem 7 ---");
class ShoppingCart {
  #items = [];

  addItem(name, price, qty = 1) {
    const existing = this.#items.find((i) => i.name === name);
    if (existing) {
      existing.qty += qty; // item pehle se hai to sirf quantity badhao
    } else {
      this.#items.push({ name, price, qty });
    }
    return this;
  }
  removeItem(name) {
    this.#items = this.#items.filter((i) => i.name !== name);
    return this;
  }
  total() {
    return this.#items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }
  showCart() {
    console.log("Cart:");
    if (this.#items.length === 0) {
      console.log("(empty)");
      return;
    }
    this.#items.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} x${item.qty} = ₹${item.price * item.qty}`);
    });
  }
}
const cart = new ShoppingCart();
cart.addItem("Pen", 10, 5).addItem("Notebook", 50, 2).addItem("Pen", 10, 1);
cart.showCart();
console.log("Total:", cart.total());
cart.removeItem("Notebook");
cart.showCart();
console.log("Total:", cart.total());
// Output:
// Cart:
// 1. Pen x6 = ₹60
// 2. Notebook x2 = ₹100
// Total: 160
// Cart:
// 1. Pen x6 = ₹60
// Total: 60
