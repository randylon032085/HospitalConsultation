let car = new Map();
car.set("brand", "Toyota");
car.set("model", "Corolla");
car.set("year", 2020);

// console.log(car.get("brand")); // Output: Toyota
// console.log(car.get("model")); // Output: Corolla
// console.log(car.get("year")); // Output: 2020

for (let [x, y] of car) {
  console.log(x + ": " + y);
}

let person = new Map();
person.set("name", "Sofia");
person.set("age", 1);
person.set("gender", "female");
person.set("name", "x");

for (let [key, value] of person) {
  console.log(key + ":" + value);
}

//SET EXAMPLE|| unordered collection of unique values
let personSet = new Set(["Sofia", "Sofia", "James"]);
// personSet.add("Sofia");
// personSet.add(1);
// personSet.add("female");
// personSet.add("james");
for (let value of personSet) {
  console.log(value);
}
//Array example || ordered collection of values
let personArray = ["Sofia", "James", "Sofia"];
for (let value of personArray) {
  console.log(value);
}
