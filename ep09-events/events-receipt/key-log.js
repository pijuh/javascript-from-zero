// keydown fires once for every key that goes down, including Shift and Enter.
document.querySelector("#box").addEventListener("keydown", (event) => {
  console.log(`key: ${event.key}`);
  if (event.key === "Enter") {
    console.log(`Enter pressed, box says: ${event.target.value}`);
  }
});
