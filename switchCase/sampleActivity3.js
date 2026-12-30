let studentName = "James";
let score = 101;

let grade;
let remarks;
let status;
let scholarship;

if (score < 0 || score > 100) {
  console.log("Invalid score");
} else {
  switch (true) {
    case score >= 90:
      grade = "A";
      remarks = "Excellent";
      break;

    case score >= 80:
      grade = "B";
      remarks = "Very Good";
      break;

    case score >= 70:
      grade = "C";
      remarks = "Good";
      break;

    case score >= 60:
      grade = "D";
      remarks = "Needs Improvement";
      break;

    default:
      grade = "F";
      remarks = "Failed";
  }

  // Determine pass or fail
  switch (score >= 75) {
    case true:
      status = "Passed";
      break;

    default:
      status = "Failed";
  }

  // Determine scholarship eligibility
  switch (score >= 90) {
    case true:
      scholarship = "Eligible";
      break;

    default:
      scholarship = "Not Eligible";
  }

  console.log("Student:", studentName);
  console.log("Score:", score);
  console.log("Grade:", grade);
  console.log("Remarks:", remarks);
  console.log("Status:", status);
  console.log("Scholarship:", scholarship);
}
