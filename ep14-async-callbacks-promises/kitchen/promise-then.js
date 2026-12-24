import { cook } from "./cook.js";

const promise = cook("Chai", 500);
console.log(promise);

promise.then((message) => {
  console.log(message);
  console.log(promise);
});
