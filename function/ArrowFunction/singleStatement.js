const add = (x, y) => x + y;
console.log(add(3, 2));

const greetings = () => console.log("Hello");

const divide = (x) => 20 / x;
let res = divide(2);

console.log(res);

// let isMul = true;
// const func = isMul
//   ? () => {
//       let res = 5 * 5;
//       document.getElementById("output").innerHTML +=
//         "The multiplication value is: " + res + "<br>";
//     }
//   : () => {
//       let res = 5 + 5;
//       document.getElementById("output").innerHTML +=
//         "The sum value is: " + res + "<br>";
//     };

let isMul = false;
const func = isMul
  ? () => {
      let res = 5 * 5;
      console.log("output\n The multiplication value is: " + res);
    }
  : () => {
      let res = 5 + 5;
      console.log("Output\n. The sum value is: " + res);
    };

func();
