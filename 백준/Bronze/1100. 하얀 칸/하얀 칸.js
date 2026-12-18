const fs = require('fs');
const input = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split("\n");

let count = 0;

for(let i=0; i<input.length; i++) {
    let chess = input[i].split("");
    if(i%2 === 0) {
        for(let j=0; j<chess.length; j+=2) {
            if(chess[j] === "F") {
                count += 1;
            }
        }
    } else {
        for(let j=1; j<chess.length; j+=2) {
            if(chess[j] === "F") {
                count += 1;
            }
        }
    }
}

console.log(count);