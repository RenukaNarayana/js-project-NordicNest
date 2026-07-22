function createProductCard(product) {

    return `
    <div class="col-12 col-md-6 col-lg-4 col-xl-4">

        <div class="product-card">

            <a href="product.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
            </a>

            <div class="product-body">

                <a href="product.html?id=${product.id}"
                   class="text-decoration-none text-dark">
                    <h5>${product.name}</h5>
                </a>

                <div class="rating">
                    ${"★".repeat(product.rating)}
                </div>

                <h4>₹${product.price.toLocaleString()}</h4>

                <div class="d-flex justify-content-between mt-3">

                    <button
                        class="btn btn-outline-brand wishlist-btn"
                        data-id="${product.id}">
                        ❤
                    </button>

                    <button
                        class="btn btn-brand add-cart"
                        data-id="${product.id}">
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>

    </div>
    `;
}

function showToast(message) {

    const toastElement = document.getElementById("liveToast");
    const toastMessage = document.getElementById("toast-message");

    if (!toastElement || !toastMessage) return;

    toastMessage.textContent = message;

    const toast = new bootstrap.Toast(toastElement);

    toast.show();
}