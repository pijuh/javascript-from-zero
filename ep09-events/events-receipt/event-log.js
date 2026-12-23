// Log every click and input event, to see what the browser sends.
function logEvent(event) {
  console.log(`${event.type} on #${event.target.id}`);
}

document.querySelector("#add").addEventListener("click", logEvent);
document.querySelector("#name").addEventListener("input", logEvent);
