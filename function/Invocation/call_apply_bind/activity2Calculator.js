//Gold=10%
//silver=5%
//Bronze=2%
const customer = {
  name: "Sarah",
  membership: "Bronze",
};

function amount(cust, sub, disc, total) {
  let price1 = 500;
  let price2 = 750;
  let price3 = 250;

  if (customer.membership === "Gold") {
    let sumPrice = price1 + price2 + price3;
    let discount = sumPrice * 0.1;
    let totalAmount = sumPrice - discount;
    console.log(
      `${cust} ${this.name}/${this.membership} | ${sub} ${sumPrice} | ${disc} ${discount} | ${total} ${totalAmount}  `,
    );
  }
  if (customer.membership === "Silver") {
    let sumPrice = price1 + price2 + price3;
    let discount = sumPrice * 0.05;
    let totalAmount = sumPrice - discount;
    console.log(
      `${cust} ${this.name}/${this.membership} | ${sub} ${sumPrice} | ${disc} ${discount} | ${total} ${totalAmount}  `,
    );
  }

  if (customer.membership === "Bronze") {
    let sumPrice = price1 + price2 + price3;
    let discount = sumPrice * 0.02;
    let totalAmount = sumPrice - discount;
    console.log(
      `${cust} ${this.name}/${this.membership} | ${sub} ${sumPrice} | ${disc} ${discount} | ${total} ${totalAmount}  `,
    );
  }
}

const info = ["Customer: ", "Subtotal: ", "Discount: ", "Total: "];
amount.apply(customer, info);
