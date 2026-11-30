// Login Form
const loginForm = document.querySelector("#loginForm");

// Form submit hone par
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Email aur password lena
    const email = document.querySelector("#loginEmail").value.trim().toLowerCase();
    const password = document.querySelector("#loginPassword").value;


    // Registered customers lena
    const users = JSON.parse(
        localStorage.getItem("hunarHubUsers")
    ) || [];


    // Customer ko email se search karna
    const loggedInUser = users.find(function(user) {
        return user.email === email && user.password === password;
    });


    // Agar customer nahi mila
    if (!loggedInUser) {
        alert("Invalid email or password. Please try again.");
        return;
    }


    // Current customer ki details save karna
    const currentUser = {
        fullName: loggedInUser.fullName,
        email: loggedInUser.email,
        phone: loggedInUser.phone
    };


    localStorage.setItem(
        "hunarHubCurrentUser",
        JSON.stringify(currentUser)
    );


    // Login successful
    alert("Welcome back, " + loggedInUser.fullName + "!");

    // Homepage par bhejna
    window.location.href = "index.html";

});