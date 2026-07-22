let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("checkout-items");
const total = document.getElementById("checkout-total");

function loadCheckout() {

    if (!container) return;

    let html = "";
    let grandTotal = 0;

    cart.forEach(item => {

        const subtotal = item.product.price * item.quantity;

        grandTotal += subtotal;

        html += `
<div class="d-flex align-items-center mb-3">

    <img
        src="${item.product.image}"
        width="70"
        height="70"
        class="rounded me-3"
        style="object-fit:cover;">

    <div class="flex-grow-1">
        <h6 class="mb-1">${item.product.name}</h6>
        <small>Qty: ${item.quantity}</small>
    </div>

    <strong>₹${subtotal.toLocaleString()}</strong>

</div>
`;

    });

    container.innerHTML = html;
    total.textContent = "₹" + grandTotal.toLocaleString();

}

loadCheckout();

document.getElementById("place-order").addEventListener("click", () => {
    console.log("Button clicked");

    const user = JSON.parse(localStorage.getItem("user"));
    console.log(user);

    if (!user) {
        alert("No user found");
        return;
    }

    console.log("User exists");

    if(!user){

        showToast("🔒 Please login first to continue!");

        setTimeout(()=>{

        window.location.href="login.html";

        },1000);

        return;

}

    const firstName = document.getElementById("first-name").value.trim();
    const lastName  = document.getElementById("last-name").value.trim();
    const email     = document.getElementById("email").value.trim();
    const phone     = document.getElementById("phone").value.trim();
    const address   = document.getElementById("address").value.trim();

    if (
        firstName === "" ||
        lastName === "" ||
        email === "" ||
        phone === "" ||
        address === ""
    ) {
        showToast("Please fill all the details before placing your order.");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

// Create a new order
const order = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    customer: {
        firstName,
        lastName,
        email,
        phone,
        address
    },
    items: cart,
    total: cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    ),
    status: "Processing"
};

let orders = JSON.parse(localStorage.getItem("orders")) || [];
// Save order
orders.push(order);

localStorage.setItem("orders", JSON.stringify(orders));

    showToast("🎉 Order Placed Successfully!");

    localStorage.removeItem("cart");

    setTimeout(() => {
        window.location.href = "index.html";
    }, 2000);

});