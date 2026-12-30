const employee = {
  name: "John",
  position: "Software Developer",
  department: "IT",
};

function employeeInfo(emp, post, dept) {
  console.log(
    `${emp} ${this.name} | ${post} ${this.position}| ${dept} ${this.department}`,
  );
}

employeeInfo.call(employee, "Employee: ", "Position: ", "Department: ");
