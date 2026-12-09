const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Operational",
        update: "Payment confirmations are back to normal."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

const tableBody = document.getElementById("service-table-body");
const filter = document.getElementById("filter");
const emptyMessage = document.getElementById("empty-message");

function renderServices(selectedStatus = "all") {

    tableBody.innerHTML = "";

    const filteredServices =
        selectedStatus === "all"
            ? services
            : services.filter(
                service => service.status === selectedStatus
            );

    if (filteredServices.length === 0) {
        emptyMessage.textContent =
            "No services match this status.";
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
    renderServices(filter.value);
});

renderServices();

const form = document.getElementById("incident-form");

const serviceField = document.getElementById("service");
const summaryField = document.getElementById("summary");

const serviceError = document.getElementById("service-error");
const summaryError = document.getElementById("summary-error");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let isValid = true;

    serviceError.textContent = "";
    summaryError.textContent = "";
    message.textContent = "";

    const selectedService = serviceField.value;
    const summary = summaryField.value.trim();

    if (!selectedService) {
        serviceError.textContent =
            "Please select a service.";
        isValid = false;
    }

    if (summary.length < 10 || summary.length > 120) {
        summaryError.textContent =
            "Incident summary must be between 10 and 120 characters.";
        isValid = false;
    }

    if (isValid) {
        message.textContent =
            `Demo report accepted for ${selectedService}`;

        form.reset();
    }
});