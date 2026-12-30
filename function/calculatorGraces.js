const employees = [
  { name: "Mark", productivity: 95, attendance: 90, teamwork: 85 },
  { name: "John", productivity: 70, attendance: 95, teamwork: 80 },
  { name: "Sarah", productivity: 88, attendance: 100, teamwork: 95 },
  { name: "David", productivity: 60, attendance: 75, teamwork: 70 },
];

const calculateScores = function (productivity, attendance, teamwork) {
  const totalScore = productivity * 0.5 + attendance * 0.3 + teamwork * 0.2;

  return totalScore;
};

function getRating(rating) {
  if (rating >= 90) {
    return "Excellent";
  }
  if (rating >= 80) {
    return "Very Good";
  }
  if (rating >= 70) {
    return "Good";
  }
  if (rating >= 60) {
    return "Needs Improvement";
  }
  return "Poor";
}

function evaluateEmployee(employee) {
  const score = calculateScores(
    //{ name: "Mark", productivity: 95, attendance: 90, teamwork: 85 },
    employee.productivity,
    employee.attendance,
    employee.teamwork,
  );

  return {
    ...employee,
    score: score,
    rating: getRating(score),
  };
}

function evaluateAllEmployees(employees) {
  const result = []; //  { name: "Mark", score: 91, },

  for (const employee of employees) {
    result.push(evaluateEmployee(employee)); //  { name: "Mark", productivity: 95, attendance: 90, teamwork: 85 },
  }

  return result;
}

const evaluationResult = evaluateAllEmployees(employees);
for (const employee of evaluationResult) {
  console.log(`${employee.name}- Score:${employee.score} - ${employee.rating}`);
}
