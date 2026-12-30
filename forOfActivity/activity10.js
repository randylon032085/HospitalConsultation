let transactions = [
  { id: "T001", customer: "Mark", amount: 1500, status: "paid" },
  { id: "T002", customer: "Anna", amount: 500, status: "pending" },
  { id: "T003", customer: "John", amount: 2500, status: "paid" },
  { id: "T004", customer: "Sarah", amount: 100, status: "cancelled" },
  { id: "T005", customer: "Peter", amount: 3000, status: "paid" },
  { id: "T006", customer: "Mark", amount: 800, status: "paid" },
  { id: "T007", customer: "Anna", amount: 4500, status: "paid" },
  { id: "T008", customer: "John", amount: 1200, status: "paid" },
  { id: "T009", customer: "Sarah", amount: 600, status: "pending" },
];

let sumTransaction = 0;
let totalAcceptedTransaction = 0;
let customers = new Set();
for (let transaction of transactions) {
  if (transaction.amount > 3000) {
    break;
  }

  if (transaction.status === "cancelled") {
    continue;
  }
  if (transaction.status === "pending") {
    continue;
  }
  sumTransaction += transaction.amount;
  totalAcceptedTransaction++;

  customers.add(transaction.customer);

  console.log(
    `Accepted: ${transaction.id} | ${transaction.customer} | ${transaction.amount} `,
  );
}

console.log(
  `Total Accepted Amount: ${sumTransaction}\nAccepted Transactions: ${totalAcceptedTransaction}`,
);
console.log(`Unique customers: ${customers.size}`);
