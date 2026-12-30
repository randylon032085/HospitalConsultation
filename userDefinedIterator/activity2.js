let ticketQue = {
  customers: ["Mark", "Anna", "John", "Sarah"],

  [Symbol.iterator]() {
    let index = 0;
    let customers = this.customers;

    return {
      next() {
        if (index < customers.length) {
          return {
            value: customers[index++],
            done: false,
          };
        }
        return {
          value: undefined,
          done: true,
        };
      },
    };
  },
};

for (let customer of ticketQue) {
  console.log("Serving: " + customer);
}

let iterator = ticketQue[Symbol.iterator]();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
