let num1 = 0;
let num2 = 889;
let operator = "/";
switch (operator) {
  case "+":
    console.log("result: " + (num1 + num2));
    break;
  case "-":
    console.log("result: " + (num1 - num2));
    break;
  case "*":
    console.log("result: " + num1 * num2);
    break;
  case "/":
    if (num2 === 0) {
      console.log("Undefined");
    } else {
      console.log("result: " + num1 / num2);
    }
    break;
  default:
    console.log(`Invalid Operator`);
}
