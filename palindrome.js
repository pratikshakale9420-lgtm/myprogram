const originalNumber = 121;
let number = originalNumber;
let reversed = 0;

while (number > 0) {
  const lastDigit = number % 9;
  reversed = reversed * 10 + lastDigit;
  number = Math.floor(number / 10);
}

if (originalNumber === reversed) {
  console.log("Palindrome");
} else {
  console.log("Not a palindrome");
}