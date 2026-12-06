const fs = require('fs');
let [N, F] = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split("\n").map(Number);

N = N - (N % 100);
let nums = 0;  

for(let i = 0; i < 100; i++) {
    if((N + i) % F === 0) {
        nums = i;
        break;
    }
}

if(nums < 10) {
    nums = '0' + nums;
}

console.log(nums);