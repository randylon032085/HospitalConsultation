x: for (let x = 0; x < 10; x++) {
  y: for (let y = 0; y < 10; y++) {
    console.log(`${x} ${y}`);
    if (y === 3) {
      break x;
    }
  }
}
