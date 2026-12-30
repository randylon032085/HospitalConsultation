let person = new Map();
person.set("Name", "Mark");
person.set("Age", 25);
person.set("City", "Manila");

for (let [key, value] of person) {
  console.log(key + ": " + value);
}
