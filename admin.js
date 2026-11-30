
// Get data from Local Storage
const users = JSON.parse(localStorage.getItem("hunarHubUsers")) || [];
const orders = JSON.parse(localStorage.getItem("hunarHubOrders")) || [];
const requests = JSON.parse(localStorage.getItem("hunarHubRequests")) || [];
const feedback = JSON.parse(localStorage.getItem("hunarHubFeedback")) || [];

// Entrepreneur information
const entrepreneurs = [
    "Gurpreet Tailors",
    "Ravi Shoe Repair",
    "Meera Pottery",
    "Asha Handicrafts",
    "Raj Local Store"
];

// Update dashboard statistics
document.getElementById("totalCustomers").textContent = users.length;

document.getElementById("totalEntrepreneurs").textContent = entrepreneurs.length;

document.getElementById("totalOrders").textContent = orders.length;

document.getElementById("totalRequests").textContent = requests.length;

document.getElementById("totalFeedback").textContent = feedback.length;


// Function to display empty messages
function showEmptyMessage(elementId, message) {
    document.getElementById(elementId).innerHTML =
        `<p class="empty-message">${message}</p>`;
}


// Function to safely display text
function safeText(value) {
    const element = document.createElement("span");
    element.textContent = value ?? "N/A";
    return element.innerHTML;
}


// Display Registered Customers
const customerList = document.getElementById("customerList");

if (users.length === 0) {
    showEmptyMessage("customerList", "No registered customers found.");
} else {
    customerList.innerHTML = `
        <table class="admin-table">
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
            </tr>

            ${users.map(user => `
                <tr>
                    <td>${safeText(user.fullName)}</td>
                    <td>${safeText(user.email)}</td>
                    <td>${safeText(user.phone)}</td>
                </tr>
            `).join("")}
        </table>
    `;
}


// Display Orders
const orderList = document.getElementById("orderList");

if (orders.length === 0) {
    showEmptyMessage("orderList", "No orders found.");
} else {
    orderList.innerHTML = `
        <table class="admin-table">
            <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Price</th>
                <th>Order Date</th>
            </tr>

            ${orders.map(order => `
                <tr>
                    <td>${safeText(order.customerName)}</td>
                    <td>${safeText(order.productName)}</td>
                    <td>${safeText(order.price)}</td>
                    <td>${safeText(order.orderDate)}</td>
                </tr>
            `).join("")}
        </table>
    `;
}


// Display Service Requests
const requestList = document.getElementById("requestList");

if (requests.length === 0) {
    showEmptyMessage("requestList", "No service requests found.");
} else {
    requestList.innerHTML = `
        <table class="admin-table">
            <tr>
                <th>Customer</th>
                <th>Entrepreneur</th>
                <th>Service</th>
                <th>Status</th>
            </tr>

            ${requests.map(request => `
                <tr>
                    <td>${safeText(request.customerName)}</td>
                    <td>${safeText(request.entrepreneurName)}</td>
                    <td>${safeText(request.serviceName)}</td>
                    <td>${safeText(request.status || "Pending")}</td>
                </tr>
            `).join("")}
        </table>
    `;
}


// Display Customer Feedback
const feedbackList = document.getElementById("feedbackList");

if (feedback.length === 0) {
    showEmptyMessage("feedbackList", "No customer feedback found.");
} else {
    feedbackList.innerHTML = `
        <table class="admin-table">
            <tr>
                <th>Customer</th>
                <th>Product / Service</th>
                <th>Rating</th>
                <th>Feedback</th>
            </tr>

            ${feedback.map(item => `
                <tr>
                    <td>${safeText(item.customerName)}</td>
                    <td>${safeText(item.itemName)}</td>
                    <td>${safeText(item.rating)} / 5</td>
                    <td>${safeText(item.feedbackText)}</td>
                </tr>
            `).join("")}
        </table>
    `;
}
