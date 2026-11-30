
// Get entrepreneur ID from URL
const urlParams = new URLSearchParams(window.location.search);
const entrepreneurId = urlParams.get("id");


// Entrepreneur information
const entrepreneurs = {

    gurpreet: {
        name: "Gurpreet Tailors",
        category: "Tailor",
        service: "Suit Stitching",
        price: "₹500",
        skills: "Stitching and Clothing Alteration"
    },

    ravi: {
        name: "Ravi Shoe Repair",
        category: "Cobbler",
        service: "Shoe Repair",
        price: "₹100",
        skills: "Shoe Repair and Basic Shoe Care"
    },

    meera: {
        name: "Meera Pottery",
        category: "Potter",
        service: "Handmade Clay Pots",
        price: "₹150",
        skills: "Pottery and Clay Craft"
    },


    asha: {
        name: "Asha Handicrafts",
        category: "Artisan",
        service: "Handmade Decorative Crafts",
        price: "₹200",
        skills: "Handmade Crafts and Decoration"
    },

    raj: {
        name: "Raj Local Store",
        category: "Small Vendor",
        service: "Local Handmade Products",
        price: "₹100",
        skills: "Local Product Selling"
    }


};


// Get selected entrepreneur
const entrepreneur = entrepreneurs[entrepreneurId];


// Get dashboard containers
const dashboardProfile =
    document.getElementById("dashboardProfile");

const dashboardRequests =
    document.getElementById("dashboardRequests");


// Check entrepreneur information
if (!entrepreneur) {

    dashboardProfile.innerHTML =
        "<p>Entrepreneur not found.</p>";

    dashboardRequests.innerHTML = "";

} else {

    // Display entrepreneur profile
    dashboardProfile.innerHTML = `
        <div class="profile-details">
            <h3>${entrepreneur.name}</h3>
            <p><strong>Category:</strong> ${entrepreneur.category}</p>
            <p><strong>Skills:</strong> ${entrepreneur.skills}</p>
            <p><strong>Service:</strong> ${entrepreneur.service}</p>
            <p><strong>Starting Price:</strong> ${entrepreneur.price}</p>
        </div>
    `;


    // Get saved service requests
    let allRequests = JSON.parse(
        localStorage.getItem("hunarHubRequests")
    ) || [];


    // Filter requests for this entrepreneur
    const entrepreneurRequests = allRequests
        .map(function(request, index) {
            return {
                request: request,
                originalIndex: index
            };
        })
        .filter(function(item) {
            return item.request.entrepreneurName === entrepreneur.name;
        });


    // Check request availability
    if (entrepreneurRequests.length === 0) {

        dashboardRequests.innerHTML =
            "<p>No service requests received yet.</p>";

    } else {

        // Display entrepreneur requests
        entrepreneurRequests.forEach(function(item) {

            const request = item.request;
            const originalIndex = item.originalIndex;

            const requestCard = document.createElement("div");

            requestCard.className = "order-history-card";

            requestCard.innerHTML = `
                <h3>${request.serviceName}</h3>

                <p><strong>Customer:</strong> ${request.customerName}</p>

                <p><strong>Contact:</strong> ${request.customerContact}</p>

                <p><strong>Details:</strong> ${request.serviceDetails}</p>

                <p><strong>Request Date:</strong> ${request.requestDate}</p>

                <p><strong>Current Status:</strong>
                    <span class="current-status">
                        ${request.status || "Pending"}
                    </span>
                </p>

                <div class="request-status-control">

                    <label>Update Request Status:</label>

                    <select class="status-select">
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Completed">Completed</option>
                    </select>

                </div>
            `;


            // Get status dropdown
            const statusSelect =
                requestCard.querySelector(".status-select");

            const currentStatus =
                requestCard.querySelector(".current-status");


            // Set existing request status
            statusSelect.value = request.status || "Pending";


            // Update request status
            statusSelect.addEventListener("change", function() {

                allRequests[originalIndex].status =
                    statusSelect.value;

                localStorage.setItem(
                    "hunarHubRequests",
                    JSON.stringify(allRequests)
                );

                currentStatus.textContent = statusSelect.value;

                alert("Request status updated successfully!");

            });


            dashboardRequests.appendChild(requestCard);

        });

    }

}
