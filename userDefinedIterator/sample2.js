let snackBox = {
  snacks: ["Sandwich", "Apple", "Juice"],

  [Symbol.iterator]() {
    let index = 0;
    let snacks = this.snacks;

    return {
      next() {
        if (index < snacks.length) {
          return {
            value: snacks[index++],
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

// for (let snack of snackBox) {
//   console.log(snack);
// }

let iterator = snackBox[Symbol.iterator]();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

let gameInventory = {
  items: ["Sword", "Shield", "Potion"],

  [Symbol.iterator]() {
    let index = 0;
    let items = this.items;

    return {
      next() {
        if (index < items.length) {
          return {
            value: items[index++],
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

for (let item of gameInventory) {
  console.log(item);
}
