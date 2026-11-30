
const currentUser = JSON.parse(
    localStorage.getItem("hunarHubCurrentUser")
);

if (!currentUser) {
    alert("Please login first.");
    window.location.href = "login.html";
} else {
    const customerName =
        currentUser.customerName ||
        currentUser.name ||
        currentUser.fullName ||
        currentUser.username ||
        "Customer";

    const customerEmail =
        currentUser.email ||
        currentUser.customerEmail ||
        "Not provided";

    const customerPhone =
        currentUser.phone ||
        currentUser.phoneNumber ||
        currentUser.mobile ||
        "Not provided";

    document.querySelector("#accountName").textContent = customerName;
    document.querySelector("#accountEmail").textContent = customerEmail;
    document.querySelector("#accountPhone").textContent = customerPhone;
}
