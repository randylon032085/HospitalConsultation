const customer1 = { name: "Mark", membership: "Gold", discount: 15 };
const customer2 = { name: "Sarah", membership: "Silver", discount: 10 };
const customer3 = { name: "David", membership: "Regular", discount: 0 };

const products = {
  laptop: 45000,
  keyboard: 2500,
  mouse: 1200,
  monitor: 12000,
  headset: 3500,
};

function ecomerceOrder(product1, product2, product3) {
  let totalOfProducts = 0;
  let deliverFees = totalOfProducts >= 50000 ? 0 : 150;

  if (this.membership === "Gold") {
    totalOfProducts = product1 + product2 + product3;
    let totalDiscount = totalOfProducts * 0.15;
    let subTotalProducts = totalOfProducts - totalDiscount;
    let finalPrice = subTotalProducts + deliverFees;

    const message = `
            Customer name: ${this.name}
            Membership: ${this.membership}
            Subtotal: ${totalOfProducts}
            Discount: ${totalDiscount}
            Delivery Fee: ${deliverFees}
            Final Payment: ${finalPrice}

            ____________________________
            
            `

      .trim()
      .replace(/^[ \t]+/gm, "");

    console.log(message);
    return;
  }
  if (this.membership === "Silver") {
    totalOfProducts = product1 + product2 + product3;
    let totalDiscount = totalOfProducts * 0.1;
    let subTotalProducts = totalOfProducts - totalDiscount;
    let finalPrice = subTotalProducts - deliverFees;

    const message = `
            Customer name: ${this.name}
            Membership: ${this.membership}
            Subtotal: ${totalOfProducts}
            Discount: ${totalDiscount}
            Delivery Fee: ${deliverFees}
            Final Payment: ${finalPrice}

            ____________________________

            `

      .trim()
      .replace(/^[ \t]+/gm, "");

    console.log(message);
    return;
  }
  if (this.membership === "Regular") {
    totalOfProducts = product1 + product2 + product3;
    let finalPrice = totalOfProducts + deliverFees;
    let totalDiscount = 0;

    const message = `
            Customer name: ${this.name}
            Membership: ${this.membership}
            Subtotal: ${totalOfProducts}
            Discount: ${totalDiscount}
            Delivery Fee: ${deliverFees}
            Final Payment: ${finalPrice}

            ____________________________
            
            `

      .trim()
      .replace(/^[ \t]+/gm, "");

    console.log(message);
    return;
  }
}

ecomerceOrder.call(
  customer1,
  products.laptop,
  products.keyboard,
  products.mouse,
);
ecomerceOrder.apply(customer2, [
  products.laptop,
  products.keyboard,
  products.mouse,
]);
const customerOrder = ecomerceOrder.bind(customer3);
customerOrder(products.laptop, products.keyboard, products.mouse);
