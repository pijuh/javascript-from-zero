function loadOrder(text) {
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error("Could not load the saved order", { cause: err });
  }
}

try {
  loadOrder("{ items: [ }");
} catch (err) {
  console.log(err.message);
  console.log("because:", err.cause.message);
}
