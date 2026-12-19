// Read the order form and its fields.
const form = document.getElementById("order-form");
const message = document.getElementById("message");

// Check the details and show the total when the form is submitted.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (name === "" || phone === "") {
        message.textContent = "Please enter your name and phone number.";
        return;
    }

    const price = Number(document.getElementById("item").value);
    const quantity = Number(document.getElementById("quantity").value);
    const total = price * quantity;
    message.textContent = "Thank you, your order has been received. Total: $" + total.toFixed(2);
});
