let numbers = {
  start: 1,

  [Symbol.iterator]() {
    let currentNumber = this.start;

    return {
      next() {
        if (currentNumber <= 5) {
          return {
            value: currentNumber++,
            done: false,
          };
        }
        return { done: true };
      },
    };
  },
};

for (let num of numbers) {
  console.log(num);
}
