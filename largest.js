const first = 12;
const second = 2;
const third = 19;

if (first === second && second === third) {
  console.log("All values are equal");
} else if (first >= second && first >= third) {
  console.log("Largest:", first);
} else if (second >= first && second >= third) {
  console.log("Largest:", second);
} else {
  console.log("Largest:", third);
}