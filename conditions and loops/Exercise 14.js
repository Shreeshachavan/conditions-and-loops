let num = parseInt(prompt("Enter a number:"));
let i = num;
let fact = 1;

while (i > 0) {
    fact = fact * i;
    i--;
}

console.log("Factorial of " + num + ": " + fact);
console.log(num + "*" + (num-1) + "*" + (num-2) + "*...*1");