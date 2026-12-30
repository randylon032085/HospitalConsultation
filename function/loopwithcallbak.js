const transactions = [
  { type: "deposit", value: 1 },
  { type: "withdraw", value: 2 },
  { type: "deposit", value: 3 },
  { type: "deposit", value: 4 },
  { type: "withdraw", value: 5 },
];

const getProduct = function (transactions, callback) {
  for (const x of transactions) {
    // console.log(x);
    callback(x);
  }
};
const data = function (x) {
  console.log(`${x.type.toUpperCase()}-${x.value}`);
};
const result = getProduct(transactions, data);
