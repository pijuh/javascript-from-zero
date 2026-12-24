import { cook } from "./cook.js";

async function serve() {
  try {
    console.log(await cook("Chai", 300));
    console.log(await cook("Mandazi", 300));
    console.log(await cook("Samosa", 300));
  } catch (err) {
    console.log("Problem:", err.message);
  } finally {
    console.log("Kitchen closed for this order");
  }
}

serve();
console.log("Serving has started");
