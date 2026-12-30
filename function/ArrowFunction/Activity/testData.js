const studentName = "Daniel";

const math = 70;
const science = 85;
const english = 70;

const calculateAverage = (math, science, english) => {
  let total = math + science + english;
  let average = total / 3;

  return average;
};

// console.log(calculateAverage(math, science, english));

const getRemarks = (average) => {
  if (average >= 90) {
    return "Excellent";
  }
  if (average >= 80) {
    return "Very Good";
  }
  if (average >= 75) {
    return "Passed";
  }
  return "Failed";
};

const displayStudent = (name, average, remarks) => {
  average = calculateAverage(math, science, english);
  remarks = getRemarks(average);
  name = studentName;

  console.log(`name: ${name}`);
  console.log(`Average grade: ${average}`);
  console.log(`Remarks ${remarks}`);
};

displayStudent();
