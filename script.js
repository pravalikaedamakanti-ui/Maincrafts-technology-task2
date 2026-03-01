document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault(); // Prevent form submission

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    // Name validation
    if (name === "") {
        alert("Name cannot be empty");
        return;
    }

    // Email validation
    if (!email.includes("@")) {
        alert("Enter a valid email address");
        return;
    }

    // Phone validation (10 digits only)
    if (phone.length !== 10 || isNaN(phone)) {
        alert("Phone number must be 10 digits");
        return;
    }

    // Message validation
    if (message === "") {
        alert("Message cannot be empty");
        return;
    }

    alert("Form submitted successfully!");
});