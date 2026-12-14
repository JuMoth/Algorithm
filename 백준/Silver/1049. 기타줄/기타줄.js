const fs = require('fs');
const input = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split("\n");

const [N, M] = input[0].split(" ").map(Number);

let minPackage = Infinity;
let maxPackage = Infinity;

for(let i=1; i<=M; i++) {
    const [packagePrice, singlePrice] = input[i].split(" ").map(Number);
    minPackage = Math.min(minPackage, packagePrice);
    maxPackage = Math.min(maxPackage, singlePrice);
}

const answer = Math.min(
    Math.ceil(N/6)*minPackage,
    N*maxPackage,
    Math.floor(N/6)*minPackage+(N%6)*maxPackage
);

console.log(answer);