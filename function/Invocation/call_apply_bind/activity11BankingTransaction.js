const account1 = { owner: "Mark", balance: 10000, accountType: "Savings" };
const account2 = { owner: "David", balance: 5000, accountType: "Checking" };
const account3 = { owner: "Sarah", balance: 20000, accountType: "Savings" };

function accountBalance(amount, transactionFee) {
  let totalDeduction = amount + transactionFee;
  let deduction = this.balance - totalDeduction;

  let currentBalance = this.balance;
  this.balance = deduction < 0 ? 0 : deduction;

  if (deduction >= 0) {
    console.log(
      `Account owner: ${this.owner}\nCurrent Balance: ${currentBalance}\nWithdrawal: ${amount}\nTransaction Fee: ${transactionFee}\nRemaining Fee: ${this.balance} \n-----------------------\n `,
    );
  } else {
    console.log(
      `Account Owner: ${this.owner}\nCurrent Balance ${this.balance}\nTransaction: Transaction Failed\n-----------------------\n`,
    );
  }
}

accountBalance.call(account1, 2000, 25);

accountBalance.apply(account2, [6000, 25]);

const clientAccount = accountBalance.bind(account3);
clientAccount(5000, 25);
clientAccount(3000, 25);
clientAccount(4000, 25);
clientAccount(7900, 25);
clientAccount(100, 25);
clientAccount(100, 25);
