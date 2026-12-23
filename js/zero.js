const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter array elements: ", (input) => {

    let arr = input.split(" ").map(Number);
    let result = [];
    let zeroCount = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 0) {
            zeroCount++;
        } else {
            result.push(arr[i]);
        }
    }

    for (let i = 0; i < zeroCount; i++) {
        result.push(0);
    }

    console.log("Output:", result.join(" "));

    rl.close();
});