function outer() {
  console.log("The outer function is executed");

  return function inner() {
    console.log("The inner function is executed");
  };
  inner();
}
const f = outer();
f();
f();
f();

//Game Score System
function game() {
  let score = 0;

  //increment function

  function incrementScore(points) {
    score += points;
    console.log(`You have added ${points}pts`);
  }
  //decrement function
  function decrement(points) {
    score -= points;
    console.log(`You have deducted ${points}pts`);
  }

  //current score
  function currentScore() {
    return score;
  }

  return {
    incrementScore,
    decrement,
    currentScore,
  };
}

//////////////////
const myGame = game();

myGame.incrementScore(2);
myGame.incrementScore(2);
myGame.incrementScore(5);
myGame.decrement(3);
score = 99999999999;
const curScore = myGame.currentScore();
console.log(`Your current score before hack is ${curScore}`);

console.log(`Your current score after hack is ${curScore}`);

function a() {
  let pts = 12;
  pts++;
  return pts;
}

const b = a();
console.log(b);
console.log(b);

console.log(b);

console.log(b);
