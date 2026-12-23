const ordered = new Date("2026-12-28T18:00:00+03:00");

// Add 7 days: dates are milliseconds since 1 January 1970 (UTC).
const DAY = 24 * 60 * 60 * 1000;
const due = new Date(ordered.getTime() + 7 * DAY);
console.log(due.toISOString().slice(0, 10));

const launch = new Date("2026-12-07T18:00:00+03:00");
const days = Math.round((ordered - launch) / DAY);
console.log(`${days} days since launch`);
