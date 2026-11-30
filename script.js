
console.log("Welcome to HunarHub!");

const categoryCards = document.querySelectorAll(".category-card");
const entrepreneurCards = document.querySelectorAll(".entrepreneur-card");

const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#searchButton");

const locationInput = document.querySelector("#locationInput");
const priceInput = document.querySelector("#priceInput");

// Selected category ko yaad rakhne ke liye
let selectedCategory = "";


// Search and Filter Function
function filterEntrepreneurs() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedLocation = locationInput.value.toLowerCase();
    const maxPrice = priceInput.value;

    entrepreneurCards.forEach(function(entrepreneurCard) {

        const entrepreneurName =
            entrepreneurCard.querySelector("h3").textContent.toLowerCase();

        const entrepreneurCategory =
            entrepreneurCard.dataset.category.toLowerCase();

        const entrepreneurLocation =
            entrepreneurCard.dataset.location.toLowerCase();

        const entrepreneurPrice =
            Number(entrepreneurCard.dataset.price);

        const matchesSearch =
            entrepreneurName.includes(searchText) ||
            entrepreneurCategory.includes(searchText);

        const matchesCategory =
            selectedCategory === "" ||
            entrepreneurCategory === selectedCategory.toLowerCase();

        const matchesLocation =
            selectedLocation === "" ||
            entrepreneurLocation === selectedLocation;

        const matchesPrice =
            maxPrice === "" ||
            entrepreneurPrice <= Number(maxPrice);

        if (
            matchesSearch &&
            matchesCategory &&
            matchesLocation &&
            matchesPrice
        ) {
            entrepreneurCard.style.display = "block";
        } else {
            entrepreneurCard.style.display = "none";
        }

    });
}


// Category Filter
categoryCards.forEach(function(categoryCard) {

    categoryCard.addEventListener("click", function() {

        selectedCategory = categoryCard.dataset.category;

        filterEntrepreneurs();

    });

});


// Search Button
if (searchButton && searchInput) {

    searchButton.addEventListener("click", filterEntrepreneurs);

    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            filterEntrepreneurs();
        }

    });

}


// Location Filter
if (locationInput) {

    locationInput.addEventListener("change", filterEntrepreneurs);

}


// Price Filter
if (priceInput) {

    priceInput.addEventListener("change", filterEntrepreneurs);

}


// =====================================
// CUSTOMER LOGIN STATUS AND NAVIGATION
// =====================================

// Get current logged-in customer
const currentUser = JSON.parse(
    localStorage.getItem("hunarHubCurrentUser")
);

// Get navigation
const navigation = document.querySelector("header nav");

if (navigation) {

    const loginLink = navigation.querySelector('a[href="login.html"]');
    const registerLink = navigation.querySelector('a[href="register.html"]');

    if (currentUser) {

        // Hide Login and Register links
        if (loginLink) {
            loginLink.style.display = "none";
        }

        if (registerLink) {
            registerLink.style.display = "none";
        }

        // Get customer name
        const customerName =
            currentUser.customerName ||
            currentUser.name ||
            currentUser.fullName ||
            currentUser.username ||
            "Customer";

        // Create greeting
        const greeting = document.createElement("span");

        greeting.className = "user-welcome";
        greeting.textContent = "Hello, " + customerName + "!";

        navigation.appendChild(greeting);


        // Create My Account link
        const accountLink = document.createElement("a");

        accountLink.href = "account.html";
        accountLink.textContent = "My Account";

        navigation.appendChild(accountLink);


        // Create Logout button
        const logoutButton = document.createElement("button");

        logoutButton.textContent = "Logout";
        logoutButton.className = "logout-btn";

        navigation.appendChild(logoutButton);


        // Logout functionality
        logoutButton.addEventListener("click", function() {

            localStorage.removeItem("hunarHubCurrentUser");

            alert("You have been logged out successfully!");

            window.location.href = "index.html";

        });

    }

}
