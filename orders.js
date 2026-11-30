// Get logged-in customer
const currentUser = JSON.parse(
    localStorage.getItem("hunarHubCurrentUser")
);


// Get order history container
const orderHistoryList =
    document.getElementById("orderHistoryList");


// Check if customer is logged in
if (!currentUser) {

    alert("Please login to view your order history.");
    window.location.href = "login.html";

} else {

    // Get all saved orders
    const allOrders = JSON.parse(
        localStorage.getItem("hunarHubOrders")
    ) || [];


    // Filter orders for the logged-in customer
    const customerOrders = allOrders.filter(function(order) {
        return order.customerEmail === currentUser.email;
    });


    // Check if customer has any orders
    if (customerOrders.length === 0) {

        orderHistoryList.innerHTML =
            "<p>No orders found. You haven't placed any orders yet.</p>";

    } else {

        // Display customer's orders
        customerOrders.forEach(function(order) {

            const orderCard = document.createElement("div");

            orderCard.className = "order-history-card";

            orderCard.innerHTML = `
                <h3>${order.productName}</h3>
                <p><strong>Price:</strong> ${order.price}</p>
                <p><strong>Order Date:</strong> ${order.orderDate}</p>
            `;

            orderHistoryList.appendChild(orderCard);

        });

    }

}