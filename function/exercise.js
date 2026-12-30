//How to define a function. (Function Statement)
function getSum(num1, num2, callback) {
  console.log(`This is the sum of the parameneters: (${num1}+${num2}) `);
  callback();
}
//Function Expression that Defines a function
const getProduct = function (callback) {
  const n1 = 2;
  const n2 = 3;
  const product = n1 * n2;
  console.log(`This is the product of ${product}`);
  const x = callback();
  return {
    p: product,
    m: "hello",
    d: x,
  };
};

const getData = function () {
  console.log("This is the data");
  return {
    data: "data",
    value: 23,
  };
};

// getSum(3, 2, getData);

//Function Expresstion that Invokes a function
const result = getProduct(getData);

console.log(result.d.value);
console.log(result.m);

////
