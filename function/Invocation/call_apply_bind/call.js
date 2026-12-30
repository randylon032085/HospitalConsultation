function greet(greetings, name) {
  console.log(
    `${greetings} ${this.title} ${name}! our ${this.position} is here to assist you.`,
  );
}
const person = {
  title: "Mr.",
  position: "QA",
};

const call = greet.call(person, "Hi", "Dylan from call");

//Function BIND
const greetLater = greet.bind(person, "Hi", "Dylan from BIND");
//Function APPLY
const greetings = ["Hi", "Dylan from apply"];
const apply = greet.apply(person, greetings);
//Function CALL
greetLater();
// greet(person.title, "Dylan"); // This will not work as expected because 'this' is not bound to 'person

function f(a, b, c) {
  return `${a}${b}${c}`;
}

console.log(f("g", "r", "y"));
