const employee1 = { name: "Mark", hourlyRate: "200" };
const employee2 = { name: "David", hourlyRate: "250" };
const employee3 = { name: "Jessica", hourlyRate: "300" };

function emp(hrLyRate) {
  let totalRate = hrLyRate * this.hourlyRate;

  console.log(`${this.name} ${totalRate} `);
}

emp.call(employee1, 40);

emp.apply(employee2, [35]);

const jessicaSal = emp.bind(employee3);
jessicaSal(20);
jessicaSal(45);
