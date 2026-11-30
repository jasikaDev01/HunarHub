
// Get logged-in customer
const currentUser = JSON.parse(
    localStorage.getItem("hunarHubCurrentUser")
);


// Get requests container
const myRequestsList =
    document.getElementById("myRequestsList");


// Check customer login
if (!currentUser) {

    alert("Please login to view your requests.");
    window.location.href = "login.html";

} else {

    // Get all saved requests
    const allRequests = JSON.parse(
        localStorage.getItem("hunarHubRequests")
    ) || [];


    // Filter requests for the logged-in customer
    const customerRequests = allRequests.filter(function(request) {
        return request.customerEmail === currentUser.email;
    });


    // Check request availability
    if (customerRequests.length === 0) {

        myRequestsList.innerHTML =
            "<p>You haven't submitted any service requests yet.</p>";

    } else {

        // Display customer's requests
        customerRequests.forEach(function(request) {

            const requestCard = document.createElement("div");

            requestCard.className = "order-history-card";

            const status = request.status || "Pending";

            requestCard.innerHTML = `
                <h3>${request.entrepreneurName}</h3>

                <p>
                    <strong>Category:</strong>
                    ${request.entrepreneurCategory}
                </p>

                <p>
                    <strong>Service:</strong>
                    ${request.serviceName}
                </p>

                <p>
                    <strong>Request Details:</strong>
                    ${request.serviceDetails}
                </p>

                <p>
                    <strong>Request Date:</strong>
                    ${request.requestDate}
                </p>

                <p>
                    <strong>Current Status:</strong>
                    <span class="request-status">${status}</span>
                </p>
            `;

            myRequestsList.appendChild(requestCard);

        });

    }

}
