let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(service, price) {
  cart.push({ service, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(service + " agregado al carrito 🛒");
}

function renderCart() {
  const list = document.getElementById("cartList");
  const totalEl = document.getElementById("total");

  if (!list) return;

  list.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.service} - $${item.price}`;
    list.appendChild(li);
    total += item.price;
  });

  totalEl.textContent = total;
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  renderCart();
}

renderCart();
