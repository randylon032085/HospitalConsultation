//Rest allows a functino to work with a variable number of arguments
//by bundling them into an array

//REST=bundles separate elements ionto an array
//SPREAD = expands an array into separate elements

function getFoods(...x) {
  console.log(x);

  console.log(...x);
}

getFoods("a", "b", "c", "d");

const firstname = "Dylan";
const middlename = "James";
const lastname = "Torda";

function fullName(...names) {
  console.log(names[2], names[0], names[1]);
  console.log(...names);
}

fullName(firstname, middlename, lastname);

//get Sum using restparameters

function getSum(...x) {
  var total = 0;

  for (let y of x) {
    total += y;
  }

  return total;
}

function getAve(...x) {
  var total = 0;
  var ave = 0;

  for (let y of x) {
    total += y;
    ave = total / x.length;
  }

  return ave;
}
const total = getSum(1, 2, 3, 4, 5);
const totalAve = getAve(1, 2, 3, 4, 5, 10);
console.log(`this is the sum of my array = ${total}`);
console.log(`This is the ave of my array = ${totalAve}`);

const numbers = [1, 2, 3, [4, 5], 5, 7];
console.log(numbers);
//flattening array
console.log(numbers.flat());
