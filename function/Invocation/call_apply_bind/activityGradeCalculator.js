const student = {
  name: "Angela",
  subject: "JavaScript",
};

function gradeCalculate(score1, score2, score3, score4) {
  let totalGrades = score1 + score2 + score3 + score4;

  let avgGrade = totalGrades / 4;

  let remarks = "";

  if (avgGrade >= 90) {
    remarks = "Excellent";
  } else if (avgGrade >= 85) {
    remarks = "Very Good";
  } else if (avgGrade >= 75) {
    remarks = "Passed";
  } else {
    remarks = "Failed";
  }

  console.log(
    `Student: ${student.name} | Subject: ${student.subject} | Average: ${avgGrade} | Remarks: ${remarks}`,
  );
}

gradeCalculate.apply(student, [54, 60, 95, 90]);
