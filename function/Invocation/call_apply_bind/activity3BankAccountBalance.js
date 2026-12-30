const account = {
  owner: "Michael",
  balance: 25000,
};

const secondAccount = {
  owner: "James",
  balance: 50000,
};

function info(owner, balance) {
  console.log(`${owner} ${this.owner} | ${balance} ${this.balance}`);
}
function info2(owner, balance) {
  console.log(`${owner} ${this.owner} | ${balance} ${this.balance}`);
}

const accnt = info.bind(account, "Owner: ", "Balance: ");
const accnt2 = info2.bind(secondAccount, "Owner: ", "Balance:");
accnt();
accnt();
accnt();
accnt2();
