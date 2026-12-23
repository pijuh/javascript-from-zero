// A fixed moment: 28 December 2026, 6 pm in Nairobi (UTC+3).
const opened = new Date("2026-12-28T18:00:00+03:00");

console.log(opened.toISOString());
console.log(opened.getUTCFullYear(), opened.getUTCMonth(), opened.getUTCDate());
console.log(opened.toLocaleString("en-KE", { timeZone: "Africa/Nairobi", dateStyle: "full", timeStyle: "short" }));
