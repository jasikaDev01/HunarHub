
// Product details data
const products = {
    claypot: {
        name: "Handmade Clay Pot",
        image: "images/ClayPot.jpg",
        description: "A traditional clay pot carefully crafted by a local potter.",
        price: "₹150"
    },

    clayvase: {
        name: "Decorative Clay Vase",
        image: "images/ClayVase.jpg",
        description: "A handmade decorative vase created using traditional pottery skills.",
        price: "₹250"
    },

    potterybowl: {
        name: "Handmade Pottery Bowl",
        image: "images/potteryBowl.webp",
        description: "A beautifully crafted pottery bowl made by a local artisan.",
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

    document.getElementById("productImage").src = selectedProduct.image;

    document.getElementById("productName").textContent = selectedProduct.name;

    document.getElementById("productDescription").textContent = selectedProduct.description;

    document.getElementById("productPrice").textContent = selectedProduct.price;

    // Send selected product ID to Order Page
    document.getElementById("orderButton").href =
        "order.html?id=" + productId;

} else {

    document.getElementById("productName").textContent = "Product Not Found";

    document.getElementById("productDescription").textContent =
        "Sorry, this product is not available.";

    document.getElementById("productImage").style.display = "none";

    document.getElementById("orderButton").style.display = "none";
}


// Display Customer Reviews
const reviewsList = document.getElementById("reviewsList");

// Get feedback from Local Storage
const allFeedback = JSON.parse(
    localStorage.getItem("hunarHubFeedback")
) || [];


if (selectedProduct) {

    // Find reviews for the selected product
    const productReviews = allFeedback.filter(review =>
        review.itemName === selectedProduct.name
    );

    reviewsList.innerHTML = "";

    if (productReviews.length > 0) {

        productReviews.forEach(review => {

            const reviewCard = document.createElement("div");
            reviewCard.className = "review-card";

            const customerName = document.createElement("h3");
            customerName.textContent = review.customerName || "Customer";

            const rating = document.createElement("p");
            rating.textContent = "Rating: " + review.rating + "/5";

            const feedback = document.createElement("p");
            feedback.textContent = review.feedbackText;

            reviewCard.appendChild(customerName);
            reviewCard.appendChild(rating);
            reviewCard.appendChild(feedback);

            reviewsList.appendChild(reviewCard);

        });

    } else {

        reviewsList.textContent = "No reviews yet for this product.";

    }

} else {

    reviewsList.textContent = "Reviews are not available.";

}
