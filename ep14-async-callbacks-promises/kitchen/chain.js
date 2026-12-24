import { cook } from "./cook.js";

cook("Chai", 300)
  .then((message) => {
    console.log(message);
    return cook("Mandazi", 300);
  })
  .then((message) => {
    console.log(message);
    return cook("Samosa", 300);
  })
  .then((message) => {
    console.log(message);
  })
  .catch((err) => {
    console.log("Problem:", err.message);
  });
