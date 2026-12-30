const operations = [
  {
    type: "addition",
    num1: 2,
    num2: 5,
  },
  {
    type: "subtraction",
    num1: 2,
    num2: 5,
  },
];

const addition = function (num1, num2) {
  if (num1 <= 0 && num2 <= 0) {
    return {
      message: "number must be greater than zero",
    };
  }

  return {
    sum: num1 + num2,
    message: "Successful ADD OPERATION",
    success: true,
  };
};

const subtraction = function (num1, num2) {
  if (num1 <= 0 && num2 <= 0) {
    return {
      message: "number must be greater than zero",
    };
  }

  return {
    difference: num1 - num2,
    message: "Successful opertaion",
    success: true,
  };
};

function processTransaction() {
  if (operations.type === "addition") {
    return addition(operations.num1, operations.num2);
  }

  if (operations.type === "subtraction") {
    return addition(operations.num1, operations.num2);
  }

  return {
    success: false,
    message: "unknown transaction",
  };
}

function processTransactions(operations) {
  let result = {};
  let tracker = 0;
  for (const operation of operations) {
    console.log(`operation ${(tracker += 1)}`);
    result = processTransaction(operation);
    console.log(`operation ${tracker} completes`);
  }
  console.log(`before the report ${result.message}`);
  return {
    result: result,
  };
}

const report = processTransactions(operations);
// console.log(report.result);

//callback example
function sayGoodbye() {
  console.log("Goodbye");
}

function sayHello() {
  console.log("Kumusta");
}
function Greetings(name, callback) {
  console.log(`Hello ${name}`);
  callback();
}

Greetings("Dylan", sayGoodbye);
