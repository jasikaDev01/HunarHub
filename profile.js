// URL se entrepreneur ki ID lena
const urlParams = new URLSearchParams(window.location.search);
const entrepreneurId = urlParams.get("id");

// Entrepreneurs ki information
const entrepreneurs = {
    gurpreet: {
        name: "Gurpreet Tailors",
        image: "images/gurpreetTailor.webp",
        category: "Tailor",
        skills: "Stitching and Clothing Alteration",
        service: "Suit Stitching",
        experience: "Sample information",
        price: "₹500"
    },

    ravi: {
        name: "Ravi Shoe Repair",
        image: "images/Cobbler.webp",
        category: "Cobbler",
        skills: "Shoe Repair and Basic Shoe Care",
        service: "Shoe Repair",
        experience: "Sample information",
        price: "₹100"
    },

    meera: {
        name: "Meera Pottery",
        image: "images/potter.webp",
        category: "Potter",
        skills: "Pottery and Clay Craft",
        service: "Handmade Clay Pots",
        experience: "Sample information",
        price: "₹150"
    },


    asha: {
        name: "Asha Handicrafts",
        image: "images/potteryBowl.webp",
        category: "Artisan",
        skills: "Handmade Crafts and Decoration",
        service: "Handmade Decorative Crafts",
        experience: "Sample information",
        price: "₹200"
    },

    raj: {
        name: "Raj Local Store",
        image: "images/ClayVase.jpg",
        category: "Small Vendor",
        skills: "Local Product Selling",
        service: "Local Handmade Products",
        experience: "Sample information",
        price: "₹100"
    }

};

// Selected entrepreneur ki information lena
const entrepreneur = entrepreneurs[entrepreneurId];

// Request Service button ka link set karna
if (entrepreneur) {
    document.querySelector("#requestButton").href =
        "request.html?id=" + entrepreneurId;
}

// Profile page par information show karna
if (entrepreneur) {
    document.querySelector(".profile-container img").src = entrepreneur.image;

    document.querySelector(".profile-details h3").textContent = entrepreneur.name;

    document.querySelectorAll(".profile-details p")[0].innerHTML =
        "<strong>Category:</strong> " + entrepreneur.category;

    document.querySelectorAll(".profile-details p")[1].innerHTML =
        "<strong>Skills:</strong> " + entrepreneur.skills;

    document.querySelectorAll(".profile-details p")[2].innerHTML =
        "<strong>Service:</strong> " + entrepreneur.service;

    document.querySelectorAll(".profile-details p")[3].innerHTML =
        "<strong>Experience:</strong> " + entrepreneur.experience;

    document.querySelectorAll(".profile-details p")[4].innerHTML =
        "<strong>Starting Price:</strong> " + entrepreneur.price;
}