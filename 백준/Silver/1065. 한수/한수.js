const fs = require('fs');
const N = +fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim();

let count = 0;

for (let i=1; i<=N; i++) {
    let digits = String(i).split("").map(Number);

    if(digits.length<=2) {
        count++;
        continue;
    }

    const diff = digits[1]-digits[0];

    let isArithmetic = true;

    for(let j=2; j<digits.length; j++) {
        if(digits[j]-digits[j-1] !== diff) {
            isArithmetic = false;
            break;
        }
    }

    if(isArithmetic) {
        count++;
    }
}

console.log(count);