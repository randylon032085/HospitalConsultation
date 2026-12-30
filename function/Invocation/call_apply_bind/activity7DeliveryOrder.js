const restaurant = {
  name: "Food Express",
  deliveryFees: 50,
  serviceFee: 20,
};

function order(name, price) {
  let total = price + this.deliveryFees + this.serviceFee;

  console.log(
    `Restaurant: ${this.name} \nFood ${name} \nPrice: ${price}\nTotal: ${total}\n--------------\n`,
  );
}

const processOrder = order.bind(restaurant);
processOrder("Burger", 150);
processOrder("Pizza", 350);
processOrder("Fried Chicken", 200);

order.apply(restaurant, ["Pasta", 180]);
