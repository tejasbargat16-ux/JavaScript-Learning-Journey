// ---------- Part 1: Basic class ----------
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    console.log(`Hi, I am ${this.name}`);
  }
  birthday() {
    this.age++;
    return this; // chaining ke liye
  }
}

const p1 = new Person("Tejas", 20);
p1.greet();
p1.birthday();
console.log(p1.age);
console.log(typeof Person);                              // class asal mein function hai
console.log(Object.getPrototypeOf(p1) === Person.prototype); // Day 15 wala concept
console.log(p1.hasOwnProperty("greet"));                 // method prototype pe hai

// ---------- Part 2: extends + super ----------
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);        // parent constructor (Day 15 ka Person.call(this, name))
    this.course = course;
  }
  study() {
    console.log(`${this.name} is studying ${this.course}`);
  }
  greet() {                  // override
    super.greet();           // parent ka greet bhi chalao
    console.log(`I study ${this.course}`);
  }
}

const s1 = new Student("Tejas", 20, "ECE");
s1.greet();
s1.study();
console.log(s1 instanceof Student, s1 instanceof Person);

// ---------- Part 3: static ----------
class MathHelper {
  static PI = 3.14159;
  static square(n) {
    return n * n;
  }
}
console.log(MathHelper.square(5));   // class pe call hota hai, object pe nahi
console.log(MathHelper.PI);

// ---------- Part 4: Private field + getter ----------
class BankAccount {
  #balance = 0;                      // bahar se access nahi hoga

  constructor(owner) {
    this.owner = owner;
  }
  deposit(amount) {
    if (amount <= 0) {
      console.log("Invalid amount");
      return this;
    }
    this.#balance += amount;
    return this;
  }
  withdraw(amount) {
    if (amount > this.#balance) {
      console.log("Insufficient balance");
      return this;
    }
    this.#balance -= amount;
    return this;
  }
  get balance() {                    // read-only jaisa property
    return this.#balance;
  }
}

const acc = new BankAccount("Tejas");
acc.deposit(1000).withdraw(300);
console.log(acc.balance);
acc.withdraw(5000);
console.log(acc.balance);
// console.log(acc.#balance);  // SyntaxError: private field bahar se nahi mil sakta

// ---------- Part 4b: Getter + Setter ----------
class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }
  get fahrenheit() {
    return (this.celsius * 9) / 5 + 32;
  }
  set fahrenheit(f) {
    this.celsius = ((f - 32) * 5) / 9;
  }
}
const t = new Temperature(25);
console.log(t.fahrenheit);
t.fahrenheit = 212;                  // setter chalega (function call nahi, assignment)
console.log(t.celsius);

// ---------- Part 5: new ke bina error ----------
try {
  Person("x", 1);
} catch (e) {
  console.log(e.message);
}
