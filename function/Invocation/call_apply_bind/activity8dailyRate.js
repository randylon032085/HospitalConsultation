const car = { brand: "Toyota", dailyRate: 1500 };
const motorcycle = { brand: "Honda", dailyRate: 800 };
const van = { brand: "Mitsubishi", dailyRate: 2500 };

function vehicle(days) {
  let totalOfRentPerDay = 0;

  if (days > 5) {
    totalOfRentPerDay = days * this.dailyRate;

    let totalDiscount = totalOfRentPerDay * 0.1;

    let totalOfrent = totalOfRentPerDay + totalDiscount;

    console.log(
      `${this.brand}\nDays: ${days}\nOriginal Price: ${this.dailyRate}\nDiscount: ${totalDiscount}\nFinal Price: ${totalOfrent} \n`,
    );
  } else {
    totalOfRentPerDay = days * this.dailyRate;

    console.log(
      `${this.brand}\nDays: ${days}\nOriginal Price: ${this.dailyRate}\nDiscount: None\nFinal Price: ${totalOfRentPerDay}\n`,
    );
  }
}

vehicle.call(car, 7);

vehicle.apply(motorcycle, [3]);

const vanRent = vehicle.bind(van);

vanRent(10);
