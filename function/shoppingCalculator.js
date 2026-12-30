const cart = [
  { name: "Keyboard", price: 1500, quantity: 2 },
  { name: "Mouse", price: 800, quantity: 1 },
  { name: "Monitor", price: 7000, quantity: 2 },
  { name: "Headset", price: 1200, quantity: 3 },
];

function calculateItemTotal(price, quantity) {
  return price * quantity;
}

function calculateCartTotal() {
  let total = 0;
  for (item of cart) {
    total += calculateItemTotal(item.price, item.quantity);
  }
  return total;
}
function applyDiscount(discount) {
  return discount;
}

function calculateFinalPrice(calculateCartTotal, applyDiscount) {
  let totalCart = calculateCartTotal();
  let totalDiscount = totalCart * applyDiscount;
  let finalPrice = totalCart - totalDiscount;
  return finalPrice;
}

console.log(`Original Total : ${calculateCartTotal()}`);
console.log(
  `Final price : ${calculateFinalPrice(calculateCartTotal, applyDiscount(0.2))}`,
);
