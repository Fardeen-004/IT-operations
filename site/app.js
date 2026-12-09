const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

const tableBody = document.getElementById("service-table-body");
const filter = document.getElementById("filter");
const search = document.getElementById("search");
const emptyMessage = document.getElementById("empty-message");

function renderServices(selectedStatus = "all", searchText = "") {

    tableBody.innerHTML = "";

    const filteredServices = services.filter(service => {

        const statusMatch =
            selectedStatus === "all" ||
            service.status === selectedStatus;

        const searchMatch =
            service.name.toLowerCase()
            .includes(searchText.toLowerCase());

        return statusMatch && searchMatch;
    });

    if (filteredServices.length === 0) {
        emptyMessage.textContent = "No matching services found.";
        return;
    }

    emptyMessage.textContent = "";

    filteredServices.forEach(service => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${service.name}</td>
            <td>
                <span class="badge ${service.status.toLowerCase()}">
                    ${service.status}
                </span>
            </td>
            <td>${service.update}</td>
        `;

        tableBody.appendChild(row);
    });
}

filter.addEventListener("change", () => {
    renderServices(filter.value, search.value);
});

search.addEventListener("input", () => {
    renderServices(filter.value, search.value);
});

renderServices();

document
    .getElementById("themeBtn")
    .addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

const form = document.getElementById("incident-form");

const serviceField = document.getElementById("service");
const summaryField = document.getElementById("summary");

const serviceError = document.getElementById("service-error");
const summaryError = document.getElementById("summary-error");

const message = document.getElementById("message");

let incidentCount = 0;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    serviceError.textContent = "";
    summaryError.textContent = "";
    message.textContent = "";

    let valid = true;

    const selectedService = serviceField.value;
    const summary = summaryField.value.trim();

    if (!selectedService) {
        serviceError.textContent =
            "Please select a service.";
        valid = false;
    }

    if (summary.length < 10 || summary.length > 120) {
        summaryError.textContent =
            "Summary must be between 10 and 120 characters.";
        valid = false;
    }

    if (valid) {

        incidentCount++;

        document.getElementById("incident-count").textContent =
            incidentCount;

        const timestamp = new Date().toLocaleString();

        message.textContent =
            `Demo report accepted for ${selectedService} at ${timestamp}`;

        form.reset();
    }
});