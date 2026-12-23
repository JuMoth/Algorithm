const fs = require('fs');
const page = +fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim();

const count = new Array(10).fill(0);

for(let digit=1; digit<=page; digit*=10) {
    const higher = Math.floor(page/(digit*10));
    const current = Math.floor((page/digit)%10);
    const lower = page%digit;

    for(let i=1; i<=9; i++) {
        count[i] += higher*digit;

        if(current>i) {
            count[i] += digit;
        } else if(current === i) {
            count[i] += lower+1;
        }
    }

    if(higher>0) {
        count[0] += (higher-1)*digit;

        if(current === 0) {
            count[0] += lower+1;
        } else {
            count[0] += digit;
        }
    }
}

console.log(count.join(" "));