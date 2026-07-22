const user = JSON.parse(localStorage.getItem("user"));
if (!user) {

    alert("Please login first to view your orders.");

    window.location.href = "login.html";
}
console.log("orders.js loaded");
const orders = JSON.parse(localStorage.getItem("orders")) || [];
console.log(orders);
const ordersContainer = document.getElementById("orders-container");


function displayOrders() {
    const ordersContainer = document.getElementById("orders-container");

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="alert alert-info">
                You haven't placed any orders yet.
            </div>
        `;
        return;
    }

    let html = "";

    orders.forEach((order, index) => {

        // 👇 Paste the SAME HTML you already have here

        html += `

        <div class="col-lg-6">

            <div class="card order-card border-0 h-100">

                <div class="card-body">

                    <h5 class="fw-bold">
                        Order #${index + 1}
                    </h5>

                    <p class="text-muted">
                        ${order.date}
                    </p>

                    <hr>

        `;

        order.items.forEach(item => {

            html += `

                <div class="d-flex justify-content-between mb-3">

                    <div>

                        <strong>${item.product.name}</strong>

                        <br>

                        Qty : ${item.quantity}

                    </div>

                    <strong>

                        ₹${(item.product.price * item.quantity).toLocaleString()}

                    </strong>

                </div>

            `;

        });

        html += `

                <hr>

                <h5 class="text-end">
                    Total : ₹${order.total.toLocaleString()}
                </h5>

                <div class="d-flex justify-content-between align-items-center mt-3">

                    <span class="badge bg-warning">
                        ${order.status || "Processing"}
                    </span>

                    <button
                        class="btn btn-danger btn-sm cancel-order"
                        data-id="${order.id}">
                        Cancel Order
                    </button>

                </div>

            </div>

        </div>

    </div>

`;

    });

    ordersContainer.innerHTML = html;
}
displayOrders();

function cancelOrder(id) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Remove the order
    orders = orders.filter(order => order.id != id);

    // Save
    localStorage.setItem("orders", JSON.stringify(orders));

    // Refresh orders first
    displayOrders();

    // Then show toast
    setTimeout(() => {
        showToast("✅ Order cancelled successfully!");
    }, 100);

}

document.addEventListener("click", function(e){

    if(e.target.classList.contains("cancel-order")){

        cancelOrder(e.target.dataset.id);

    }

});