let students = new Map([
  ["mark", 90],
  ["Anna", 75],
  ["John", 85],
  ["Sarrah", 70],
  ["Peter", 95],
]);

for (let [key, value] of students) {
  if (value >= 80) {
    console.log(key + " - " + value);
  }
}
