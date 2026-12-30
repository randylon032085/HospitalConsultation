let employees = new Map([
  ["Mark", 45000],
  ["Anna", 65000],
  ["John", 55000],
  ["Sarah", 80000],
  ["Peter", 60000],
]);

let currentSalary = 0;
let highEarners = 0;

for (let [key, value] of employees) {
  console.log(`${key} - ${value}`);
}

console.log(`\n Employees earning at least 60000: `);

for (let [key, value] of employees) {
  if (value >= 60000) {
    console.log(`${key}`);
  }
}

for (let [key, value] of employees) {
  currentSalary += value;

  if (value >= 60000) {
    highEarners++;
  }
}

console.log(`\n Total Salary: ${currentSalary}`);
console.log(`\n High Earners: ${highEarners}`);
