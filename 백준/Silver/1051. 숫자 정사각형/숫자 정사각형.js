const fs = require('fs');
const input = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split("\n");

const [N, M] = input[0].split(" ").map(Number);

const arr = [];

for(let i=0; i<N; i++) {
    arr.push(input[i+1].split("").map(Number));
}

let max = 1;

if(N === 1 || M === 1) {
    console.log(1);
} else {
    for(let i=0; i<N; i++) {
        for(let j=0; j<M; j++) {
            const startNum = arr[i][j];

            for(let k=0; k<Math.min(N-i, M-j); k++) {
                if(
                    arr[i][j] === startNum &&
                    arr[i][j+k] === startNum &&
                    arr[i+k][j] === startNum &&
                    arr[i+k][j+k] === startNum
                ) {
                    const size = k+1;
                    max = Math.max(max, size*size);
                }
            }
        }
    }

    console.log(max);
}