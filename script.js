const donationForm = document.getElementById("donationForm");

donationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const food = document.getElementById("food").value;
    const item = document.getElementById("item").value.trim();
    const quantity = document.getElementById("quantity").value.trim();

    // Check required fields
    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        food === "" ||
        item === "" ||
        quantity === ""
    ) {
        alert("Please fill in all required fields.");
        return;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Check phone number
    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
        alert("Please enter a valid contact number.");
        return;
    }

    // Show success message
    alert(
        "Thank you, " + name +
        "! Your donation form has been submitted successfully."
    );

    donationForm.reset();

});
