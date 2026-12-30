let numbers = {
  start: 1,
  end: 3,

  [Symbol.iterator]() {
    let current = this.start;
    let last = this.end;

    return {
      next() {
        if (current <= last) {
          return {
            value: current++,
            done: false,
          };
        }
        return { done: true };
      },
    };
  },
};

for (let number of numbers) {
  console.log(number);
}

let person = {
  name: "John",
  age: 30,
};

for (let p of person) {
  console.log(p);
}
