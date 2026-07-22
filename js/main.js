const featuredContainer = document.getElementById("featured-products");

// Load cart from Local Storage
window.cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Products
function displayProducts() {

    if (!featuredContainer) return;

    let cards = "";

products.forEach(product => {

    cards += createProductCard(product);

});

    featuredContainer.innerHTML = cards;

}

// Update Cart Badge
function updateCartCount() {

    const badge = document.getElementById("cart-count");

    if (!badge) return;

    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    badge.textContent = totalItems;

}

// Add Product
function addToCart(id) {
    console.log("addToCart() called");

    console.log("User:", JSON.parse(localStorage.getItem("user")));

   const user = JSON.parse(localStorage.getItem("user"));


    if(!user){

    showToast("🔒 Please login first to continue!");

    setTimeout(()=>{

        window.location.href="login.html";

    },1000);

    return;

}

    const product = products.find(p => p.id == id);

    if (!product) return;

    const existingItem = cart.find(item => item.product.id == id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            product: product,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

showToast(`🛒 ${product.name} added to cart successfully!`);

}

// Click Event
document.addEventListener("click", function (e) {

    if (e.target.classList.contains("add-cart")) {

        addToCart(e.target.dataset.id);

    }

});

// Initialize
displayProducts();
updateCartCount();

function checkLogin(){

const user = JSON.parse(
localStorage.getItem("user")
);


return user !== null;

}

const profileLink = document.getElementById("profile-link");

if (profileLink) {

    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {

        profileLink.href = "profile.html";
        profileLink.textContent = "👤 " + user.name;

    } else {

        profileLink.href = "login.html";
        profileLink.textContent = "👤";

    }

}

const ordersLink = document.getElementById("orders-link");

if (ordersLink) {

    ordersLink.addEventListener("click", function (e) {

        e.preventDefault();

        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {

            showToast("🔒 Please login first to continue!");

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1000);

            return;
        }

        window.location.href = "orders.html";

    });

}