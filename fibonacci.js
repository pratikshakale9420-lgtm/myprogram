const terms = 8;
let first = 0;
let second = 1;
const series = [];

for (let count = 0; count < terms; count++) {
  series.push(first);
  const next = first + second;
  first = second;
  second = next;
}

console.log(series.join(", "));