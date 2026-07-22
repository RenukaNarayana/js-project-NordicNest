// Wishlist data
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistContainer = document.getElementById("wishlist-container");

// Save wishlist
function saveWishlist() {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}




// ------------------------------
// Add product to wishlist
// ------------------------------
function addToWishlist(id) {

    const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    showToast("🔒 Please login first to continue!");
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1000);
    return;
}

    const product = products.find(p => p.id == id);

    if (!product) return;

    const exists = wishlist.some(item => item.id == id);

    if (exists) {
        showToast("❤️ Already in wishlist!");
        return;
    }

    wishlist.push(product);

    saveWishlist();

    showToast("❤️ Product added to wishlist!");
}

// ------------------------------
// Display Wishlist
// ------------------------------
function displayWishlist() {

    if (!wishlistContainer) return;

    wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.length === 0) {

        wishlistContainer.innerHTML = `
            <div class="alert alert-info">
                Your wishlist is empty.
            </div>
        `;

        return;
    }

    let html = "";

    wishlist.forEach(product => {

        html += `
        <div class="col-md-6 col-lg-4">

            <div class="product-card h-100">

                <img src="${product.image}" class="img-fluid">

                <div class="product-body">

                    <h5>${product.name}</h5>

                    <h4>₹${product.price.toLocaleString()}</h4>

                    <div class="d-grid gap-2 mt-3">

                        <button
                            class="btn btn-brand move-cart"
                            data-id="${product.id}">
                            Move to Cart
                        </button>

                        <button
                            class="btn btn-outline-danger remove-wishlist"
                            data-id="${product.id}">
                            Remove
                        </button>

                    </div>

                </div>

            </div>

        </div>
        `;
    });

    wishlistContainer.innerHTML = html;
}

displayWishlist();

// ------------------------------
// Remove wishlist item
// ------------------------------
function removeWishlist(id) {

    wishlist = wishlist.filter(item => item.id != id);

    saveWishlist();

    displayWishlist();

    showToast("🗑️ Product removed from wishlist!");
}

// ------------------------------
// Move to Cart
// ------------------------------
function moveToCart(id) {

    const user = JSON.parse(localStorage.getItem("user"));


if(!user){

    showToast("🔒 Please login first to continue!");

    setTimeout(()=>{

        window.location.href="login.html";

    },1000);

    return;

}

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = wishlist.find(item => item.id == id);

    if (!product) return;

    const existing = cart.find(item => item.product.id == id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            product: product,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    wishlist = wishlist.filter(item => item.id != id);

    saveWishlist();

    displayWishlist();

    if (typeof updateCartCount === "function") {
        updateCartCount();
    }

    showToast("🛒 Product moved to cart successfully!");
}

// ------------------------------
// Event Delegation
// ------------------------------
document.addEventListener("click", function (e) {

    

    if (e.target.classList.contains("wishlist-btn")) {

        addToWishlist(Number(e.target.dataset.id));

    }

    if (e.target.classList.contains("remove-wishlist")) {

        removeWishlist(Number(e.target.dataset.id));

    }

    if (e.target.classList.contains("move-cart")) {

        moveToCart(Number(e.target.dataset.id));

    }

});