const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", (input: string) => {

    let n: number = Number(input);
    let factorial: number = 1;

    for (let i = 1; i <= n; i++) {
        factorial = factorial * i;
    }

    console.log("Factorial:", factorial);

    rl.close();
});