const fs = require('fs');
const input = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split("\n");

const N = Number(input[0]);
const height = input[1].split(" ").map(Number);

let answer = [];

for(let i=N-1; i>=0; i--) {
    answer.splice(height[i], 0, i+1);
}

console.log(answer.join(" "));