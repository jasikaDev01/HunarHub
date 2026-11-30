// Service Request Form
const requestForm = document.querySelector("#requestForm");

// Get entrepreneur ID from URL
const urlParams = new URLSearchParams(window.location.search);
const entrepreneurId = urlParams.get("id");

// Entrepreneur information
const entrepreneurs = {

    gurpreet: {
        name: "Gurpreet Tailors",
        category: "Tailor",
        service: "Suit Stitching"
    },

    ravi: {
        name: "Ravi Shoe Repair",
        category: "Cobbler",
        service: "Shoe Repair"
    },

    meera: {
        name: "Meera Pottery",
        category: "Potter",
        service: "Handmade Clay Pots"
    },

    asha: {
        name: "Asha Handicrafts",
        category: "Artisan",
        service: "Handmade Decorative Crafts"
    },

    raj: {
        name: "Raj Local Store",
        category: "Small Vendor",
        service: "Local Handmade Products"
    }


};

// Get selected entrepreneur
const entrepreneur = entrepreneurs[entrepreneurId];

// Display entrepreneur details
if (entrepreneur) {

    document.querySelector("#entrepreneurName").textContent =
        "Name: " + entrepreneur.name;

    document.querySelector("#entrepreneurCategory").textContent =
        "Category: " + entrepreneur.category;

    document.querySelector("#entrepreneurService").textContent =
        "Service: " + entrepreneur.service;

    document.querySelector("#serviceName").value =
        entrepreneur.service;

}

// Success popup elements
const successPopup = document.querySelector("#successPopup");
const closePopup = document.querySelector("#closePopup");

// Handle service request submission
requestForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check whether the customer is logged in
    const currentUser = JSON.parse(
        localStorage.getItem("hunarHubCurrentUser")
    );

    if (!currentUser) {

        alert("Please login before submitting a service request.");

        window.location.href = "login.html";

        return;
    }

    // Check whether entrepreneur information is available
    if (!entrepreneur) {

        alert("Entrepreneur information not found.");

        return;
    }

    // Get customer and service details
    const customerName =
        document.querySelector("#customerName").value.trim();

    const customerContact =
        document.querySelector("#customerContact").value.trim();

    const serviceName =
        document.querySelector("#serviceName").value.trim();

    const serviceDetails =
        document.querySelector("#serviceDetails").value.trim();

    const requestDate =
        document.querySelector("#requestDate").value;

    // Create a new service request
    const newRequest = {

        customerName: customerName,
        customerEmail: currentUser.email,
        customerContact: customerContact,

        entrepreneurName: entrepreneur.name,
        entrepreneurCategory: entrepreneur.category,

        serviceName: serviceName,
        serviceDetails: serviceDetails,
        requestDate: requestDate,

        submissionDate: new Date().toLocaleString(),
        status: "Pending"

    };

    // Get previously saved service requests
    let requests = JSON.parse(
        localStorage.getItem("hunarHubRequests")
    ) || [];

    // Add the new request
    requests.push(newRequest);

    // Save service requests in Local Storage
    localStorage.setItem(
        "hunarHubRequests",
        JSON.stringify(requests)
    );

    // Display success message
    document.querySelector("#successMessage").textContent =
        "Your request to " + entrepreneur.name +
        " has been submitted successfully!";

    successPopup.style.display = "flex";

    // Reset the form
    requestForm.reset();

});

// Close the success popup
closePopup.addEventListener("click", function() {

    successPopup.style.display = "none";

});