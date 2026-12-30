const customer = {
  name: "JOhn",
  days: 5,
};

const cars = [
  { name: "Toyota Vios", pricePerDay: 1500 },
  { name: "Honda Civic", pricePerDay: 2500 },
  { name: "Mitsubishi Montero", pricePerDay: 3500 },
];

const welcomeCustomer = (name) => {
  return `Welcome ${name}`;
};

const rentalService = {
  company: "DriveNow Rentals",
  message: "Thank you for choosing our service!",

  getCompanyName() {
    const welcome = welcomeCustomer(customer.name);
    return `${welcome} to ${this.company}!\n\nCompany: ${this.company}`;
  },

  showMessage() {
    return this.message;
  },
};

const calculateRentalCost = (pricePerDay, days) => {
  let totalCOst = pricePerDay * days;

  return totalCOst;
};

// const getSumOfPrice = (car, days) => {
//   let totalPriceOfProduct = 0;
//   let carName = "Honda Civic";
//   let dailyRate = 0;
//   for (car of cars) {
//     if (car.name === carName) {
//       totalPriceOfProduct = calculateRentalCost(car.pricePerDay, days);
//       dailyRate = car.pricePerDay;
//     }
//   }
//   return {
//     total: totalPriceOfProduct,
//     carname: carName,
//     dailyrate: dailyRate,
//   };
// };

const selectedCar = cars[2];
const totalPrice = calculateRentalCost(selectedCar.pricePerDay, customer.days);

function Rental(customer, carName, totalPrice, days) {
  this.customerName = customer.name;
  this.carName = selectedCar.name;
  this.totalPrice = totalPrice;

  this.days = customer.days;
}

const rentInfo = new Rental(
  customer,
  selectedCar.name,
  totalPrice,
  customer.days,
);

console.log("\n" + rentalService.getCompanyName());
console.log(rentalService.showMessage());

console.log("\n\n============ Rental Information =============\n");
console.log(
  `Customer name: ${rentInfo.customerName}
Vehicle: ${rentInfo.carName}
RentalDays: ${customer.days}\nDaily Rate: ${selectedCar.pricePerDay}
Total Rental Cost: ${rentInfo.totalPrice} `,
);
console.log("\n=============================================\n");
