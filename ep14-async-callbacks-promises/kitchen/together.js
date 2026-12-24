import { cook } from "./cook.js";

console.time("one by one");
await cook("Chai", 400);
await cook("Mandazi", 400);
console.timeEnd("one by one");

console.time("together");
const done = await Promise.all([cook("Chai", 400), cook("Mandazi", 400)]);
console.timeEnd("together");
console.log(done);
