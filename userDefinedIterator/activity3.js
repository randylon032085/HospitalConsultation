let inventory = {
  items: ["Sword", null, "Shiled", "Potion", null, "Magic ring"],

  [Symbol.iterator](startIndex = 0) {
    let index = startIndex;
    let items = this.items;

    return {
      next() {
        while (index < items.length && items[index] === null) {
          index++;
        }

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

for (let item of inventory) {
  console.log(item);
}

let iterator = inventory[Symbol.iterator](4);
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
