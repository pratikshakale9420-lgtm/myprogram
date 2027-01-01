const number = 16;
let isPrime = number >= 2;

for (let divisor = 2; divisor < number; divisor++) {
  if (number % divisor === 0) {
    isPrime = false;
    break;
  }
}

console.log(isPrime ? "Prime" : "Not prime");