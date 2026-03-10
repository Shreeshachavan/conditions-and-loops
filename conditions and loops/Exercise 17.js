let num = parseInt(prompt("Enter a number:"));
let divisors = "";

for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
        divisors += i + " ";
    }
}

console.log("Divisors of " + num + ": " + divisors);