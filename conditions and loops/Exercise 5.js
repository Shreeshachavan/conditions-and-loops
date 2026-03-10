let num = parseInt(prompt("Enter a number:"));
let sum = 0;
let digit;

do {
    digit = num % 10;
    sum = sum + digit;
    num = Math.floor(num / 10);
} while (num > 0);

console.log("Sum of digits: " + sum);