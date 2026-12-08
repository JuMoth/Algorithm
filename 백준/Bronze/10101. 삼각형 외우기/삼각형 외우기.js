const fs = require('fs');
let [a, b, c] = fs.readFileSync(process.platform === "linux"?'/dev/stdin':'./input.txt').toString().trim().split("\n").map(Number);

if(a === 60 && b === 60 && c === 60) {
    console.log("Equilateral");
} else if(a+b+c === 180 && (a === b || b === c || a === c)) {
    console.log("Isosceles");
} else if(a+b+c === 180 && a !== b && b !== c && a !== c) {
    console.log("Scalene");
} else {
    console.log("Error");
}