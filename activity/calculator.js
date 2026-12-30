var input_number1 = document.getElementById("input_number1");
var div_result = document.getElementById("div_result");
var numberList = [];

function render() {
  numberList.push(input_number1.value);
  var sum = numberList.reduce((total, number) => total + number);

  div_result.innerHTML = `${numberList.join("+")} = ${sum}`;
  input_number1.value = "";
}

function addition() {
  render();
}
// numberList.join("");
