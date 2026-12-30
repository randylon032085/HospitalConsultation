let numbers = new Set([10, 15, 20, 25, 30, 35, 40]);

for (let value of numbers) {
  if (value === 35) {
    break;
  }
  if (value % 20 === 0) {
    continue;
  }
  console.log(value);
}
