// Product details
const products = {
    claypot: {
        name: "Handmade Clay Pot",
        price: "₹150"
    },

    clayvase: {
        name: "Decorative Clay Vase",
        price: "₹250"
    },

    potterybowl: {
        name: "Handmade Pottery Bowl",
        price: "₹200"
    }
};


// Get selected product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");


// Find selected product
const selectedProduct = products[productId];


// Display selected product details
if (selectedProduct) {

    document.getElementById("orderProductName").textContent =
        selectedProduct.name;

    document.getElementById("orderProductPrice").textContent =
        selectedProduct.price;

} else {

    document.getElementById("orderProductName").textContent =
        "Product Not Found";

    document.getElementById("orderProductPrice").textContent =
        "Price unavailable";
}


// Handle order form submission
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check logged-in customer
    const currentUser = JSON.parse(
        localStorage.getItem("hunarHubCurrentUser")
    );

    if (!currentUser) {
        alert("Please login before placing an order.");
        window.location.href = "login.html";
        return;
    }

    if (!selectedProduct) {
        document.getElementById("orderMessage").textContent =
            "Sorry, this product is not available.";

        return;
    }


    // Get customer details
    const customerName =
        document.getElementById("customerName").value;

    const customerPhone =
        document.getElementById("customerPhone").value;

    const customerAddress =
        document.getElementById("customerAddress").value;


    // Create order details
    const newOrder = {
        customerName: customerName,
        customerEmail: currentUser.email,
        customerPhone: customerPhone,
        customerAddress: customerAddress,
        productName: selectedProduct.name,
        price: selectedProduct.price,
        orderDate: new Date().toLocaleString()
    };


    // Get previously saved orders
    let orders = JSON.parse(
        localStorage.getItem("hunarHubOrders")
    ) || [];


    // Add new order
    orders.push(newOrder);


    // Save orders in Local Storage
    localStorage.setItem(
        "hunarHubOrders",
        JSON.stringify(orders)
    );


    // Show confirmation message
    document.getElementById("orderMessage").textContent =
        "Thank you, " + customerName +
        "! Your order request for " + selectedProduct.name +
        " has been submitted successfully.";


    // Reset form
    orderForm.reset();

});