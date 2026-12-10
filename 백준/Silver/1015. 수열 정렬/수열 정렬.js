const fs = require('fs');
let input = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split('\n');

let N = parseInt(input[0]);
let A = input[1].split(' ').map(Number);

let sortedA = A.map((value, index) => [value, index]);
sortedA.sort((a, b) => a[0] - b[0]);

let P = Array(N);
for(let i = 0; i < N; i++) {
    let [value, originalIndex] = sortedA[i];
    P[originalIndex] = i;
}

console.log(P.join(' '));