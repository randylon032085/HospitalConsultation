function Car(name, model, year) {
  this.name = name;
  this.model = model;
  this.year = year;
}

const myCar = new Car("Toyota", "Mustang", 1969);

console.log(myCar.name); // Output: Ford

// const obj = {
//   name: "Hary",
//   getAge: () => {
//     return 10;
//   },
// };

// console.log(`The age of ${obj.name} is: ${obj.getAge()}`);
