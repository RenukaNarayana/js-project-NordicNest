const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("category");

// Container for product cards
const shopContainer = document.getElementById("shop-products");

let currentProducts = [];

// Initially display all products
let initialProducts = products;

if (selectedCategory) {
    initialProducts = products.filter(product =>
        product.category === selectedCategory
    );
}

displayShopProducts(initialProducts);

// Function to display products
function displayShopProducts(productList) {

    currentProducts = [...productList];

    let cards = "";

    currentProducts.forEach(product => {
        cards += createProductCard(product);
    });

    shopContainer.innerHTML = cards;

}

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function () {

        const category = this.dataset.category;

        console.log("Clicked:", category);

        if (category === "All") {

            displayShopProducts(products);

        } else {

            const filteredProducts = products.filter(product =>
                product.category === category
            );

            console.log(filteredProducts);

            displayShopProducts(filteredProducts);

        }

    });

});

const searchInput = document.getElementById("search-input");

searchInput.addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayShopProducts(filteredProducts);

});

const sortSelect = document.getElementById("sort-products");

sortSelect.addEventListener("change", function () {

    let sorted = [...currentProducts];

    switch (this.value) {

        case "low-high":
            sorted.sort((a, b) => a.price - b.price);
            break;

        case "high-low":
            sorted.sort((a, b) => b.price - a.price);
            break;

        case "rating":
            sorted.sort((a, b) => b.rating - a.rating);
            break;

        case "name":
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;

    }

    displayShopProducts(sorted);

});