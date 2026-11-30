const fullNameInput = document.getElementById("full_name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm_password");
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Full Name validation
    if (fullNameInput.value.trim() === "") {
        message.textContent = "Please enter your full name.";
        message.style.color = "red";
    }

    // Password length validation
    else if (passwordInput.value.length < 8) {
        message.textContent = "Password must be at least 8 characters long.";
        message.style.color = "red";
    }

    // Password matching validation
    else if (passwordInput.value !== confirmPasswordInput.value) {
        message.textContent = "Passwords do not match.";
        message.style.color = "red";
    }

    // All validations passed
    else {

        // Collect registration data
        const registrationData = {
            full_name: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            password: passwordInput.value,
            confirm_password: confirmPasswordInput.value
        };

        const jsonData = JSON.stringify(registrationData);

        console.log(typeof registrationData);
        console.log(typeof jsonData);

        

        // Verify collected data
        console.log(registrationData.full_name);
        console.log(registrationData.email);

        // Display success message
        message.textContent = "Form validation successful.";
        message.style.color = "green";
    }
});