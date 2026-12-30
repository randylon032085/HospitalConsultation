const greet = () => {
  console.log("Welcome to personal information system\n");
};

const getFullName = (firstName, LastName) => {
  return {
    firstName: firstName,
    lastName: LastName,
  };
};

const getAge = (birthYear) => {
  return 2026 - birthYear;
};

const displayInfo = (firstName, LastName, birthYear) => {
  const greeting = greet();
  const fullName = getFullName(firstName, LastName);
  const age = getAge(birthYear);

  console.log(`Full Name: ${fullName.firtName} ${fullName.lastName}`);
  console.log(`Age: ${age}`);

  console.log(
    `\nPersonal Information \nName: ${firstName} ${LastName} \nAge: ${age}`,
  );
};

displayInfo("Daniel", "Cruz", 2006);
