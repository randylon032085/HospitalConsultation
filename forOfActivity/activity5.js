let scores = new Set([65, 80, 92, 70, 74, 75, 55]);

for (let value of scores) {
  value >= 75
    ? console.log(value + " - Passed")
    : console.log(value + " - Failed");
}
