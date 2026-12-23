const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function add(a, b) {
    if (b === undefined) {
        return a + a;
    }

    return a + b;
}

rl.question("Enter first number: ", (input1) => {

    rl.question("Enter second number: ", (input2) => {

        let a = Number(input1);
        let b = Number(input2);

        console.log("Result:", add(a, b));

        rl.close();
    });
});