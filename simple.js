const principal = 10000;
const rate = 5;
const time = 2;

const interest = (principal * rate * time) / 100;
const totalAmount = principal + interest;

console.log("Simple interest:", interest);
console.log("Total amount:", totalAmount);