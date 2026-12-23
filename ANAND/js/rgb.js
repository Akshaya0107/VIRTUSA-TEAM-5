const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Red value: ", (r) => {

    rl.question("Enter Green value: ", (g) => {

        rl.question("Enter Blue value: ", (b) => {

            let red = Number(r);
            let green = Number(g);
            let blue = Number(b);

            let hex =
                "#" +
                red.toString(16).padStart(2, "0") +
                green.toString(16).padStart(2, "0") +
                blue.toString(16).padStart(2, "0");

            console.log("Hexadecimal:", hex.toUpperCase());

            rl.close();
        });
    });
});