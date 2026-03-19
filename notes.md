# Object-Oriented Programming (OOP)

## What is OOP?

Object-Oriented Programming is a programming paradigm based on the concept of **objects**.

- A **paradigm** defines how we write and organize code in a program.
- In OOP, we represent **real-world entities as objects**.

### Example:

```js
let user = {
  name: "John",
  role: "admin",
  addUser() {
    // logic here
  },
  removeUser() {
    // logic here
  },
};
```

👉 An object contains:

- **Data** → `name`, `role`
- **Behavior** → `addUser()`, `removeUser()`

✔️ An object can have both **data and behavior**

---

# 4 Pillars of OOP

1. Inheritance
2. Encapsulation
3. Abstraction
4. Polymorphism

---

## 1. Inheritance

Inheritance is a mechanism that allows us to create a new class based on an existing class.

👉 It helps in:

- Code reuse
- Extending functionality

---

## 2. Encapsulation

Encapsulation is the process of **hiding data from the outside world**.

👉 It ensures:

- Data security
- Controlled access

---

## 3. Abstraction

Abstraction is a way of:

- Hiding **implementation details**
- Showing only **essential functionality**

👉 In simple terms:

> Ignore unnecessary details and show only what is required.

---

## 4. Polymorphism

Polymorphism means **"many forms"**.

👉 In OOP:

- We can have **methods with the same name**
- But **different implementations**

---

# Constructor Function (JavaScript)

A constructor function is a pattern in JavaScript used to create multiple objects.

### Key Points:

- Acts as a **template or blueprint** for creating objects
- Helps in creating multiple instances
- Can be used to implement inheritance
