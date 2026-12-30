const account = {
  accountNumber: "ACC-1001",
  owner: "Mark",
  balance: 10000,
};

const transactions = [
  { type: "deposit", amount: 5000 }, //ok
  { type: "withdraw", amount: 3000 },
  { type: "withdraw", amount: 15000 },
  { type: "deposit", amount: 2000 },
  { type: "withdraw", amount: 4000 },
  { type: "deposit", amount: -1000 },
  { type: "withdraw", amount: 1000 },
];

const deposit = function (balance, amount) {
  const totalBalance = 0;
  if (amount <= 0) {
    return {
      balance,
      success: false,
      message: "Invalid Amount",
    };
  }

  return {
    balance: balance + amount,
    success: true,
    message: "Deposit Successfully",
  };
};

const withDraw = function (balance, amount) {
  const totalBalance = 0;
  if (balance < amount) {
    return {
      balance,
      success: false,
      message: "Insuficient fund",
    };
  }
  return {
    balance: balance - amount,
    success: true,
    message: "Withdraw Succesfully",
  };
};

function processTransaction(balance, transactions) {
  if (transactions.type === "deposit") {
    return deposit(balance, transactions.amount);
  }
  if (transactions.type === "withdraw") {
    return withDraw(balance, transactions.amount);
  }
}

function processTransactions(account, transactions, callback) {
  let balance = account.balance;
  let successful = 0; //1,
  let failed = 0;

  for (const x of transactions) {
    const result = processTransaction(balance, x);
    balance = result.balance;
    if (result.success) {
      successful++;
    } else {
      failed++;
    }
    callback(x, result);
  }

  return {
    // name: account.owner,
    finalBalance: balance,
    successfulTransaction: successful,
    faliedTransaction: failed,
  };
}

console.log(`Account Owner: ${account.owner}`);
console.log(`Account Balance: ${account.balance} \n`);

const printing = function (x, result) {
  let boolean = true;
  let status =
    result.success === boolean ? "SUCCESS" : `FAILED: ${result.message}`;

  console.log(`${x.type.toUpperCase()} ${x.amount} - ${status}`);
};

const report = processTransactions(account, transactions, printing);

console.log(`\nFinal Balance: ${report.finalBalance}`);
console.log(`Successful Transaction: ${report.successfulTransaction}`);
console.log(`Failed Transaction: ${report.faliedTransaction}`);

// let color = "blue";
// let feedback = color === "red" ? "Good" : "Bad";
// console.log(feedback);
