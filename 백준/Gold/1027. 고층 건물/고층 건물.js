const fs = require('fs');
const input = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split('\n');

const N = Number(input[0]);
const buildings4 = input[1].split(' ').map(Number);

let answer = 0;

for(let i=0; i<N; i++){
    let count = 0;

    let minSlope = Infinity;

    for(let j=i-1; j>=0; j--){
        const slope = (buildings4[i] - buildings4[j]) / (i - j);

        if(slope < minSlope){
            count++;
            minSlope = slope;
        }
    }

    let maxSlope = -Infinity;

    for(let j=i+1; j<N; j++){
        const slope = (buildings4[i] - buildings4[j]) / (i - j);

        if(slope > maxSlope){
            count++;
            maxSlope = slope;
        }
    }

    answer = Math.max(answer, count);
}

console.log(answer);