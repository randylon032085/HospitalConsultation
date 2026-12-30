const customer = {
  customerId: "CUS - 1001",
  name: "Mark",
  walletBalance: 15000,
};

const orders = [
  { type: "purchase", amount: 5000 },
  { type: "refund", amount: 2000 },
  { type: "purchase", amount: 8000 },
  { type: "purchase", amount: 10000 },
  { type: "refund", amount: 1500 },
  { type: "purchase", amount: -500 },
  { type: "refund", amount: 3000 },
  { type: "purchase", amount: 2000 },
];

const purchase = function (balance, amount) {
  if (amount < 0) {
    return {
      balance,
      success: false,
      message: "Invalid Amount",
    };
  }
  if (balance > 0 && amount < balance) {
    return {
      balance: balance - amount,
      success: true,
      message: "Succesful Transaction",
    };
  }

  return {
    balance,
    success: false,
    message: "Insuficient Funds",
  };
};

const refund = function (balance, amount) {
  if (amount > 0) {
    return {
      balance: balance + amount,
      success: true,
      message: "Successful Trsanction",
    };
  }
  return {
    balance,
    success: false,
    message: "Invalid Amount",
  };
};

function processOrder(balance, orders) {
  if (orders.type === "purchase") {
    return purchase(balance, orders.amount);
  }
  if (orders.type === "refund") {
    return refund(balance, orders.amount);
  }
}

function processOrders(customer, orders, callback) {
  let balance = customer.walletBalance;
  let success = 0;
  let failed = 0;

  for (const order of orders) {
    const result = processOrder(balance, order);
    balance = result.balance;
    if (result.success) {
      success++;
    } else {
      failed++;
    }
    callback(result, order);
  }
  return {
    finalsBalance: balance,
    successfulTransaction: success,
    failedTransaction: failed,
  };
}
console.log("=========== Order Processing ============");
const printing = function (result, orders) {
  let boolean = true;
  let status =
    result.success === boolean ? "SUCCESS" : `FAILED: ${result.message}`;

  console.log(`${orders.type.toUpperCase()} ${orders.amount} - ${status}`);
  console.log(`CURRENT BALANCE: ${result.balance} \n`);
};

const report = processOrders(customer, orders, printing);

console.log("============ Final Balance ==============");
console.log(`Customer: ${customer.name}`);
console.log(`Starting Balance: ${customer.walletBalance}`);
console.log(`Final Balance: ${report.finalsBalance}\n`);
console.log(`Succesful orders: ${report.successfulTransaction}`);
console.log(`Succesful orders: ${report.failedTransaction}`);
