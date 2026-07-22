const cartItems = document.getElementById("cart-items");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    console.log("Cart inside displayCart:", cart);

    if(cart.length === 0){

        cartItems.innerHTML = `
            <div class="alert alert-info">
                Your cart is empty.
            </div>
        `;

        return;
    }

    let html = "";

    let subtotal = 0;

    cart.forEach(item=>{

        subtotal += item.product.price * item.quantity;

        html += `

        <div class="cart-item">

            <img src="${item.product.image}">

            <div class="cart-info">

                <h5>${item.product.name}</h5>

                <p>${item.product.category}</p>

                <h5 class="cart-price">
                    ₹${item.product.price.toLocaleString()}
                </h5>

            </div>

            <div>

                <div class="quantity-controls">

                <button
                    class="btn btn-sm btn-outline-secondary decrease"
                    data-id="${item.product.id}">
                    -
                </button>

                <span class="mx-3 fw-bold">
                    ${item.quantity}
                </span>

                <button
                    class="btn btn-sm btn-outline-secondary increase"
                    data-id="${item.product.id}">
                    +
                </button>

            </div>
            <button
                class="btn btn-danger btn-sm mt-3 remove-item"
                data-id="${item.product.id}">
                Remove
            </button>

            </div>

        </div>

        `;

    });

    cartItems.innerHTML = html;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toLocaleString();

    document.getElementById("total").textContent =
        "₹" + subtotal.toLocaleString();

}

displayCart();


function increaseQuantity(id) {

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find(item => item.product.id == id);

    if (!item) return;

    item.quantity++;

    saveCart();

    showToast("➕ Quantity updated!");
}
function decreaseQuantity(id) {

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find(item => item.product.id == id);

    if (!item) return;

    if (item.quantity > 1) {
        item.quantity--;
        showToast("➖ Quantity updated!");
    } else {
        cart = cart.filter(item => item.product.id != id);
        showToast("🗑️ Product removed from cart!");
    }

    saveCart();
}

function removeItem(id) {

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.filter(item => item.product.id != id);

    saveCart();

    showToast("🗑️ Product removed from cart!");
}


function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

    if (typeof updateCartCount === "function") {
        updateCartCount();
    }
}

document.addEventListener("click", function (e) {

    if (e.target.classList.contains("increase")) {

        increaseQuantity(e.target.dataset.id);

    }

    if (e.target.classList.contains("decrease")) {

        decreaseQuantity(e.target.dataset.id);

    }

    if (e.target.classList.contains("remove-item")) {

        removeItem(e.target.dataset.id);

    }

});


const checkoutBtn = document.getElementById("checkout-btn");

if (checkoutBtn) {

checkoutBtn.addEventListener("click", function(){


const user = JSON.parse(localStorage.getItem("user"));


if(!user){

    showToast("🔒 Please login first to continue!");

    setTimeout(()=>{

        window.location.href="login.html";

    },1000);

    return;

}


if(cart.length === 0){

    showToast("🛒 Your cart is empty!");

    return;

}


window.location.href="checkout.html";


});

}

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) {
            showToast("🛒 Your cart is empty!");
            return;
        }

        window.location.href = "checkout.html";

    });

}

