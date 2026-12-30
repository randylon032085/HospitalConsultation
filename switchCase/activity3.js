let studentName = "Mark";
let score = 59;

let grade;
let remarks;
let stat;
let scholarship;

if (score < 0 || score > 100) {
  console.log("Invalid Score");
} else {
  let flag = true;
  switch (flag) {
    case score >= 90:
      scholarship = "Eligible";

      break;
    default:
      scholarship = "Not Eligible";
      break;
  }

  switch (flag) {
    case score <= 74:
      stat = "Failed";
      break;
    default:
      stat = "Passed";
      break;
  }
  switch (flag) {
    case score >= 60:
      switch (flag) {
        case score >= 90:
          grade = "A";
          remarks = "Excellent";
          stat;
          break;
        case score >= 80 && score <= 89:
          grade = "B";
          remarks = "Very Good";
          break;
        case score >= 70 && score <= 79:
          grade = "C";
          remarks = "Good";
          stat;
          break;
        case score >= 60 && score <= 69:
          grade = "D";
          remarks = "Needs Improvement";
          stat;
          break;

        default:
          console.log("Invalid");
          break;
      }

      break;
    default:
      grade = "F";
      remarks = "Failesd";
      stat;
  }
  console.log(
    `Student: ${studentName} \nScore: ${score} \nGrade:${grade} \nRemarks:${remarks} \nStatus: ${stat} \nScholarship: ${scholarship}`,
  );
}
