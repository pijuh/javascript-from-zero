// Mistake: months count from zero. 12 is not December, it is January of the next year.
const wrong = new Date(2026, 12, 25);
const right = new Date(2026, 11, 25);

console.log(wrong.toDateString());
console.log(right.toDateString());
