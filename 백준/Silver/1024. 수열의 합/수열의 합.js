const fs = require('fs');
const [N, L] = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split(" ").map(Number);

let answer = [];

for(let i=L; i<=100; i++) {
    const temp = N-(i*(i-1))/2;

    if(temp>=0 && temp%i === 0) {
        const x = temp/i;

        for(let j=0; j<i; j++) {
            answer.push(x+j);
        }
        break;
    }
}

console.log(answer.length === 0 ? -1 : answer.join(' '));