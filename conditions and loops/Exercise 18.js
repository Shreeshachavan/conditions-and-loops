let n = parseInt(prompt("How many terms?"));

let a = 0, b = 1;

console.log("Fibonacci sequence:");

for (let i = 1; i <= n; i++) {
    console.log(a);
    let next = a + b;
    a = b;
    b = next;
}