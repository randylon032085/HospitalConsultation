const cart = [
  { name: "Keyboard", price: 1500, quantity: 2 },
  { name: "Mouse", price: 800, quantity: 1 },
  { name: "Monitor", price: 7000, quantity: 2 },
  { name: "Headset", price: 1200, quantity: 3 },
];

function calculateItemTotal(price, quantity) {
  return price * quantity;
}

function calculateCartTotal(cart) {
  let total = 0;
  for (item of cart) {
    total += calculateaq2ItemTotal(item.price, item.quantity);
  }
  return total;
}
function applyDiscount(total, discountPercentage) {
  return total * (discountPercentage / 100);
}

function calculateFinalPrice(cart, discountPercentage) {
  let totalCart = calculateCartTotal(cart);
  let totalDiscount = applyDiscount(totalCart, discountPercentage);

  return {
    originalTotal: totalCart,
    discount: totalDiscount,
    finalPrice: totalCart - totalDiscount,
  };
}

const result = calculateFinalPrice(cart, 20);
console.log("Original Total:", result.originalTotal);
console.log("Discount:", result.discount);
console.log("Final Price:", result.finalPrice);
