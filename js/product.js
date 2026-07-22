// Read product ID from URL

const productId = Number(params.get("id"));

// Find matching product
const product = products.find(p => p.id === productId);

// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display product
document.getElementById("product-image").src = product.image;
document.getElementById("product-name").textContent = product.name;
document.getElementById("product-price").textContent =
    "₹" + product.price.toLocaleString();
document.getElementById("product-description").textContent =
    product.description;
document.getElementById("product-rating").textContent =
    "★".repeat(product.rating);

// Quantity
let quantity = 1;

const quantityText = document.getElementById("quantity");

document.getElementById("plus").addEventListener("click", () => {

    quantity++;

    quantityText.textContent = quantity;

});

document.getElementById("minus").addEventListener("click", () => {

    if (quantity > 1) {

        quantity--;

        quantityText.textContent = quantity;

    }

});

// Add to Cart
document.getElementById("add-product-cart").addEventListener("click", () => {

    const user = JSON.parse(localStorage.getItem("user"));

    if(!user){
        showToast("🔒 Please login first to continue!");
        window.location.href="login.html";
        return;
    }

    const existingItem = cart.find(item => item.product.id === product.id);

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({
            product: product,
            quantity: quantity
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));
    showToast("🛒 Product added to cart successfully!");

    alert(`${quantity} ${product.name} added to cart!`);

});

const related = products
.filter(p => p.category === product.category && p.id !== product.id)
.slice(0,4);

document.getElementById("related-products").innerHTML =
related.map(createProductCard).join("");