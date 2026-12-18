const goal = 5000;
const weekly = 700;
let savings = 0;
let weeks = 0;

while (savings < goal) {
  savings += weekly;
  weeks++;
}

console.log(`Goal reached in ${weeks} weeks`);
console.log(`Saved: ${savings} KES`);
