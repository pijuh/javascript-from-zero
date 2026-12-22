// The receipt from the objects episode, now drawn on a web page.
const receipt = {
  customer: "Wanjiku",
  items: [
    { name: "Chai", price: 350 },
    { name: "Mandazi", price: 120 },
  ],
};

const customerText = document.querySelector("#customer");
customerText.textContent = `Receipt for ${receipt.customer}`;

const list = document.querySelector("#items");
let total = 0;
for (const item of receipt.items) {
  const li = document.createElement("li");
  li.textContent = `${item.name}: KES ${item.price}`;
  if (item.price > 200) {
    li.classList.add("big");
  }
  list.append(li);
  total += item.price;
}

document.querySelector("#total").textContent = `Total: KES ${total}`;
