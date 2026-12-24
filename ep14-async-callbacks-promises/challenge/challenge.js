// Your turn: write an async function serveOrder(dishes).
// For each dish, in order: await cook(dish, 200) and print the message.
// If a dish fails, print "Skipped: " and the error message, then carry on with the next dish.
// When every dish is done, print "Order done".
import { cook } from "./cook.js";

const dishes = ["Chai", "Samosa", "Mandazi"];
