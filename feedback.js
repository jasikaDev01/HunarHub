
// Get feedback form
const feedbackForm = document.getElementById("feedbackForm");

// Handle feedback form submission
feedbackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check whether the customer is logged in
    const currentUser = JSON.parse(
        localStorage.getItem("hunarHubCurrentUser")
    );

    if (!currentUser) {

        alert("Please login before submitting feedback.");

        window.location.href = "login.html";

        return;
    }

    // Get customer details
    const customerName =
        document.getElementById("customerName").value.trim();

    const itemName =
        document.getElementById("itemName").value.trim();

    const feedbackText =
        document.getElementById("feedbackText").value.trim();

    // Get selected star rating
    const selectedRating =
        document.querySelector('input[name="rating"]:checked');

    // Check whether a rating is selected
    if (!selectedRating) {

        document.getElementById("feedbackMessage").textContent =
            "Please select a star rating.";

        return;
    }

    // Create feedback details
    const newFeedback = {

        customerName: customerName,
        customerEmail: currentUser.email,
        itemName: itemName,
        rating: selectedRating.value,
        feedbackText: feedbackText,
        feedbackDate: new Date().toLocaleString()

    };

    // Get previously saved feedback
    let feedbackList = JSON.parse(
        localStorage.getItem("hunarHubFeedback")
    ) || [];

    // Add new feedback
    feedbackList.push(newFeedback);

    // Save feedback in Local Storage
    localStorage.setItem(
        "hunarHubFeedback",
        JSON.stringify(feedbackList)
    );

    // Show confirmation message
    document.getElementById("feedbackMessage").textContent =
        "Thank you, " + customerName +
        "! Your feedback has been submitted successfully.";

    // Reset form
    feedbackForm.reset();

});
