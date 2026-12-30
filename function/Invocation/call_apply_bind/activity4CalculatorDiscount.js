const product = {
  name: "Gaming Mouse",
  price: "1800",
};

function info(disctotal, discAmount, finalPrice) {
  let discount = 0.3;
  let totalDiscount = product.price * discount;
  let finalDiscount = product.price - totalDiscount;

  console.log(
    `${disctotal} ${discount * 100}% ${discAmount} ${totalDiscount} ${finalPrice} ${finalDiscount} `,
  );
}
//10%,20%,30%
info.call(product, "For ", ": Discount ", ": Final Balance: ");
