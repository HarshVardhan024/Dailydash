let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function renderCart() {
    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-details">
                    <h3>${item.name}</h3>
                    <p>₹${item.price} x ${item.quantity}</p>
                    <button onclick="removeItem(${index})">Remove</button>
                </div>
            </div>
        `;
    });

    cartTotal.textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function checkout() {
  const email = localStorage.getItem("loggedInEmail");

  if (!email) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }

  const userData = JSON.parse(localStorage.getItem(email));
  const savedBox = document.getElementById("savedAddressBox");

  if (userData && userData.address) {
    savedBox.innerHTML = `
      <p><b>Saved Address:</b></p>
      <p style="border:1px solid #ddd;padding:8px;border-radius:6px">${userData.address}</p>
      <button onclick="useSavedAddress()">Use This Address</button>
      <hr>
      <p>OR enter new address below:</p>
    `;
  } else {
    savedBox.innerHTML = "<p>No saved address. Please enter new address.</p>";
  }

  document.getElementById("addressModal").style.display = "block";
}

let selectedAddress = "";

function useSavedAddress() {
  const email = localStorage.getItem("loggedInEmail");
  const userData = JSON.parse(localStorage.getItem(email));
  selectedAddress = userData.address;
  alert("Saved address selected");
}

function placeOrderNow() {
  const email = localStorage.getItem("loggedInEmail");
  const userData = JSON.parse(localStorage.getItem(email));
  const newAddr = document.getElementById("newAddress").value;

  if (!selectedAddress && !newAddr) {
    alert("Please select or enter address");
    return;
  }

  const finalAddress = selectedAddress || newAddr;

  // Save new address if entered
  if (newAddr) {
    userData.address = newAddr;
    localStorage.setItem(email, JSON.stringify(userData));
  }

  const cartTotal = document.getElementById("cart-total").innerText;
  const orders = JSON.parse(localStorage.getItem("orders_" + email)) || [];

  const newOrder = {
    id: "DD" + Math.floor(Math.random() * 100000),
    total: cartTotal,
    address: finalAddress,
    date: new Date().toLocaleString()
  };

  orders.push(newOrder);
  localStorage.setItem("orders_" + email, JSON.stringify(orders));

  alert("Order placed successfully!");
  localStorage.removeItem("cart");
  window.location.href = "profile.html";
}

function closeModal() {
  document.getElementById("addressModal").style.display = "none";
}
