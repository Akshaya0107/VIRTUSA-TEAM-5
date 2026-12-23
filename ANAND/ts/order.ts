import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a sentence: ", (sentence) => {

    const words = sentence.split(" ");

    const result = words.map(word =>
        word.split("").reverse().join("")
    );

    console.log("Output:", result.join(" "));

    rl.close();
});