const employee1 = { name: "Robert", position: "Developer", basicSalary: 40000 };
const employee2 = { name: "Jessica", position: "Designer", basicSalary: 35000 };
const employee3 = { name: "Michael", position: "Manager", basicSalary: 50000 };

function performanceAttendande(score, attendance) {
  let basicSalary = this.basicSalary;
  let basiclSlaryWithBonus = 0;
  let bonusAmount = 0;

  if (score >= 90 && attendance >= 95) {
    bonusAmount = basicSalary * 0.2;
    basiclSlaryWithBonus = bonusAmount + basicSalary;

    const message = `
          =========Employee Performance=========

          Employee name: ${this.name}
          Basic Salary: ${basicSalary}
          Bonus: ${bonusAmount}

          
          Total Salary: ${basiclSlaryWithBonus}
          ======================================

    `
      .trim()
      .replace(/^[ \t]+/gm, "");

    console.log(message);

    return;
  }
  if (score >= 80 && attendance >= 90) {
    bonusAmount = basicSalary * 0.1;
    basiclSlaryWithBonus = bonusAmount + basicSalary;

    const message = `
          ______________________________________

          Employee name: ${this.name}
          Basic Salary: ${basicSalary}
          Bonus: ${bonusAmount}

      
          Total Salary: ${basiclSlaryWithBonus}
          ======================================
    `
      .trim()
      .replace(/^[ \t]+/gm, "");

    console.log(message);

    return;
  }
  if (score >= 70 && attendance >= 85) {
    bonusAmount = basicSalary * 0.05;
    basiclSlaryWithBonus = bonusAmount + basicSalary;

    bonusAmount = basicSalary * 0.1;
    basiclSlaryWithBonus = bonusAmount + basicSalary;
    const message = `
          ______________________________________

          Employee name: ${this.name}
          Basic Salary: ${basicSalary}
          Bonus: ${bonusAmount}

    
          Total Salary: ${basiclSlaryWithBonus}
          ======================================

    `
      .trim()
      .replace(/^[ \t]+/gm, "");

    console.log(message);
  } else {
    bonusAmount = 0;
    const message = `
         ______________________________________

          Employee name: ${this.name}
          Basic Salary: ${this.basicSalary}
          Bonus: ${bonusAmount}

   
          Total Salary: ${this.basicSalary}
          =====================================
    `
      .trim()
      .replace(/^[ \t]+/gm, "");

    console.log(message);
  }
}

performanceAttendande.call(employee1, 85, Math.round(75));

performanceAttendande.apply(employee2, [91, Math.round(90)]);

const employeePerformance = performanceAttendande.bind(employee3);
employeePerformance(90, Math.round(0));
