let number = 12345;
let reversed = 0;

while (number > 0) {
  const lastDigit = number % 10;
  reversed = reversed * 10 + lastDigit;
  number = Math.floor(number / 10);
}

console.log("Reversed:", reversed);