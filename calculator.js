const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first number: ", (num1) => {
    rl.question("Enter second number: ", (num2) => {

        let a = Number(num1);
        let b = Number(num2);

        console.log("----- Basic Calculator -----");

        console.log("Addition       : " + (a + b));
        console.log("Subtraction    : " + (a - b));
        console.log("Multiplication : " + (a * b));

        if (b !== 0) {
            console.log("Division       : " + (a / b));
            console.log("Modulus        : " + (a % b));
        } else {
            console.log("Division       : Cannot divide by zero");
            console.log("Modulus        : Cannot divide by zero");
        }

        rl.close();
    });
});