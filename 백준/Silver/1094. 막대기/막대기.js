const fs = require('fs');
let X = +fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim();

let stick = 64;
let count = 0;

while (X > 0) {
    if (stick > X) {
        stick /= 2;
    } else {
        X -= stick;
        count++;
    }
}

console.log(count);