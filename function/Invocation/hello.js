const user = {
  name: "Alex",
  greet(greeting) {
    return `${greeting}, ${this.name}!`;
  },
};

// Dot notation (most common)
console.log(user.greet("Hello")); // "Hello, Alex!"

// Bracket notation (useful for dynamic method names)
const action = "greet";
console.log(user[action]("Hi")); // "Hi, Alex!"
