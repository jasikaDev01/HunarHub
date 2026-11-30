// Registration Form
const registerForm = document.querySelector("#registerForm");

// Form submit hone par
registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Input fields ki values lena
    const fullName = document.querySelector("#fullName").value.trim();
    const email = document.querySelector("#email").value.trim().toLowerCase();
    const phone = document.querySelector("#phone").value.trim();
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#confirmPassword").value;


    // Check empty fields
    if (!fullName || !email || !phone || !password || !confirmPassword) {
        alert("Please fill in all the fields.");
        return;
    }


    // Password match check karna
    if (password !== confirmPassword) {
        alert("Password and Confirm Password do not match!");
        return;
    }


    // Previously registered customers lena
    let users = JSON.parse(
        localStorage.getItem("hunarHubUsers")
    ) || [];


    // Check whether email is already registered
    const existingUser = users.find(function(user) {
        return user.email === email;
    });


    if (existingUser) {
        alert("This email is already registered. Please login.");
        return;
    }


    // New customer details
    const newUser = {
        fullName: fullName,
        email: email,
        phone: phone,
        password: password
    };


    // Add new customer
    users.push(newUser);


    // Save customer details
    localStorage.setItem(
        "hunarHubUsers",
        JSON.stringify(users)
    );


    // Success message
    alert("Registration successful! Please login.");


    // Reset form
    registerForm.reset();


    // Go to login page
    window.location.href = "login.html";

});