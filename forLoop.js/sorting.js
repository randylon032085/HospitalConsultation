let number = [20, 1, 30, 15];

for (let x = 0; x < number.length - 1; x++) {
  for (let y = 0; y < number.length - 1 - x; y++) {
    if (number[y] > number[y + 1]) {
      let currentNumber = number[y];

      number[y] = number[y + 1];
      number[y + 1] = currentNumber;
    }
  }
}

console.log(number);
