const fs = require('fs');
let input = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split('\n');

let N = input[0];
let A = input[1].split(" ").map(Number).sort((a, b) => a - b);
let B = input[2].split(" ").map(Number).sort((a, b) => b - a);

let answer = 0;

for(let i = 0; i < N; i++){
    answer += A[i] * B[i];
}

console.log(answer);