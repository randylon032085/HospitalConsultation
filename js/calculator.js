// linking the input field
var num1 = document.getElementById("input_num1");
var num2 = document.getElementById("input_num2");
var result = document.getElementById("input_result");

function addition() {
  var sum = parseFloat(num1.value) + parseFloat(num2.value);
  result.value = sum;
}

function subtraction() {
  var diff = parseFloat(num1.value) - parseFloat(num2.value);
  result.value = diff;
}

function multiplication() {
  var product = parseFloat(num1.value) * parseFloat(num2.value);
  result.value = product;
}

function division() {
  var quotient = parseFloat(num1.value) / parseFloat(num2.value);
  result.value = quotient;
}
