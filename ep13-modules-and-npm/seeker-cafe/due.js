import dayjs from "dayjs";

const ordered = dayjs("2026-12-28");
const due = ordered.add(7, "day");

console.log("Ordered:", ordered.format("ddd D MMM YYYY"));
console.log("Pay by: ", due.format("ddd D MMM YYYY"));
