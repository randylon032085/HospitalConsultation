const carts = [
  { name: "Keyboard", price: 2000, quantity: 2 },
  { name: "Mouse", price: 2000, quantity: 1 },
  { name: "Headset", price: 1000, quantity: 1 },
  { name: "Monitor", price: 100, quantity: 1 },
];

const customerName = "Daniel";

const calculateSubtotal = (price, quantity) => {
  let total = price * quantity;

  return total;
};

const calculateCartTotal = (carts) => {
  let productSubtotal = 0;

  for (const cart of carts) {
    let eachProduct = calculateSubtotal(cart.price, cart.quantity);

    productSubtotal += eachProduct;
  }
  return productSubtotal;
};

const applyDiscount = (total, discount = 0) => {
  let totalProduct = calculateCartTotal(total);
  let prodDiscount = 0;
  let totalDiscount = 0;
  if (totalProduct >= 10000) {
    prodDiscount = totalProduct * 0.15;
    totalDiscount = totalProduct - prodDiscount;

    return {
      message: "%15",
      total: totalDiscount,
      prodDiscount: prodDiscount,
    };
  }
  if (totalProduct >= 5000) {
    prodDiscount = totalProduct * 0.1;
    totalDiscount = totalProduct - prodDiscount;

    return {
      message: "%10",
      total: totalDiscount,
      prodDiscount: prodDiscount,
    };
  }
  return {
    message: "%0",
    total: totalProduct,
    prodDiscount: discount,
  };
};

const calculateShipping = (total, shippingFee = 150) => {
  const afterDiscount = applyDiscount(total);
  const totalProduct = calculateCartTotal(total);
  const fee = totalProduct >= 5000 ? 0 : shippingFee;

  return {
    message: fee === 0 ? "Free" : "Standard",
    shippingFee: fee === 0 ? "N/A" : `$${fee}`,
    totalPurchased:
      fee === 0
        ? afterDiscount.total.toFixed(2)
        : (afterDiscount.total + fee).toFixed(2),
  };
};

const generateReceipt = (customerName, carts, total, shipping) => {
  console.log(`=============== ONLINE STORE RECEIPT ==================\n`);
  console.log(`Customer Name: ${customerName}\n\n`);
  total = applyDiscount(carts);
  shipping = calculateShipping(carts);

  for (const cart of carts) {
    let totalquantity = cart.price * cart.quantity;
    console.log(
      `${cart.name} - ${cart.quantity} X ${cart.price} = ${totalquantity}`,
    );
  }

  console.log("\n\n-------------------------------------------------------");
  console.log(`Cart Total: $${calculateCartTotal(carts)}`);
  console.log(
    `Discount: ${total.prodDiscount.toFixed(2)}\nDiscount percentage: ${total.message}\nAfter Discount: $${total.total.toFixed(2)}`,
  );
  console.log(`Shipping: ${shipping.message}`);
  console.log(`Shipping Fee: ${shipping.shippingFee}`);
  console.log("\n\n-------------------------------------------------------\n");
  console.log(`Final Amount: $${shipping.totalPurchased}`);
  console.log(`\n========================================================\n`);
};

generateReceipt(customerName, carts);
