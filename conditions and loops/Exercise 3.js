let systemGenerateNumber = Math.floor(Math.random() * 10) + 1;
let userNumber;

do {
    userNumber = parseInt(prompt("Guess the number (1-10):"));

    if (userNumber < systemGenerateNumber) {
        console.log("Too low! Try again.");
    } 
    else if (userNumber > systemGenerateNumber) {
        console.log("Too high! Try again.");
    }

} while (userNumber !== systemGenerateNumber);

console.log("Correct! You guessed the number.");