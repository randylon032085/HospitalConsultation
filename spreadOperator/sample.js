function getData() {
  const base = { role: "dev", status: "regular" };
  const newProfile = { ...base, name: "james", age: 18 };
  return newProfile;
}

const result = getData();
console.log(result.role); // Output: { role: 'dev', status: 'regular', name: 'james', age: 18 }
const employees = [
  { name: "Mark", productivity: 95, attendance: 90, teamwork: 85 },
  { name: "John", productivity: 70, attendance: 95, teamwork: 80 },
  { name: "Sarah", productivity: 88, attendance: 100, teamwork: 95 },
  { name: "David", productivity: 60, attendance: 75, teamwork: 70 },
];
const data = [];

for (const emp of employees) {
  data.push(emp);
}

for (let d of data) {
  console.log(d.name);
}
