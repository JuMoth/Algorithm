const fs = require('fs');
const input = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split("\n");

const N = Number(input[0]);

const strings = input.slice(1, N + 1);

let result = "";

for (let i=0; i<strings[0].length; i++) {

    let char = strings[0][i];

    for (let j=1; j<N; j++) {

        if (char !== strings[j][i]) {
            char = "?";
            break;
        }
    }

    result += char;
}

console.log(result);