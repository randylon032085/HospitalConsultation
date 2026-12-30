let numbers = new Set([10, 70, 25, 30, 25, 40, 10, 50]);

let currentSum = 0;

for (let value of numbers) {
  if (value > 20) {
    currentSum++;
  }
}

console.log("Numbers greater than 20: " + currentSum);
