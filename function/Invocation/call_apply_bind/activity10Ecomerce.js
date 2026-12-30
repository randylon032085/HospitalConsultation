const customer1 = { name: "Alex", discount: 10 };
const customer2 = { name: "Sophia", discount: 15 };
const customer3 = { name: "Daniel", discount: 20 };

function checkOut(prod1, prod2, prod3) {
  let totalProd = prod1 + prod2 + prod3;
  let serviceFee = 100;
  if (totalProd > 2000) {
    serviceFee = 0;
  }

  let divDisc = this.discount / 100;
  let discount = totalProd * divDisc;
  let totalDiscount = totalProd - discount;

  let finalPrice = totalDiscount + serviceFee;
  console.log(
    `Customer name: ${this.name}\nDiscount Percent: ${divDisc * 100}%\nDiscount Amount: ${discount}\nDelivery Fee: ${serviceFee}\nTotal: ${finalPrice}\n  `,
  );
}

checkOut.call(customer1, 500, 300, 200);

checkOut.apply(customer2, [1000, 500, 250]);

const checkOutCustomer = checkOut.bind(customer3);
checkOutCustomer(800, 400, 300);
checkOutCustomer(3000, 400, 300);
