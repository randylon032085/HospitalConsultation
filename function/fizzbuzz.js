//if 3 & 5 = fizzbuzz
//if 3 = fizz
//if 5 = buzz
const fizzBuzz = (limit) => {
  for (let x = 0; x <= limit; x++) {
    if (x % 3 == 0 && x % 5 == 0) {
      console.log("fizzbuzz");
    } else if (x % 3 == 0) {
      console.log("fizz");
    } else if (x % 5 == 0) {
      console.log("buzz");
    } else {
      console.log(x);
    }
  }
};

fizzBuzz(10);
