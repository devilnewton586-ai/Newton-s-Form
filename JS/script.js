const form = document.getElementById("validationForm");
const loadingScreen = document.getElementById("loadingScreen");
const formCard = document.getElementById("formCard");
const successCard = document.getElementById("successCard");
const resetButton = document.getElementById("resetButton");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
        return;
    }

    loadingScreen.classList.remove("hidden");

    setTimeout(function () {
        loadingScreen.classList.add("hidden");
        formCard.classList.add("hidden");
        successCard.classList.remove("hidden");
    }, 3000);
});

resetButton.addEventListener("click", function () {
    form.reset();

    clearValidation(fullName, "nameError");
    clearValidation(email, "emailError");
    clearValidation(password, "passwordError");
    clearValidation(confirmPassword, "confirmPasswordError");

    document.getElementById("termsError").textContent = "";

    successCard.classList.add("hidden");
    formCard.classList.remove("hidden");
});

function validateForm() {
    let isValid = true;

    clearValidation(fullName, "nameError");
    clearValidation(email, "emailError");
    clearValidation(password, "passwordError");
    clearValidation(confirmPassword, "confirmPasswordError");

    document.getElementById("termsError").textContent = "";

    if (fullName.value.trim().length < 2) {
        showError(fullName, "nameError", "Please enter your full name.");
        isValid = false;
    } else {
        showValid(fullName);
    }

    if (!isValidEmail(email.value.trim())) {
        showError(email, "emailError", "Please enter a valid email address.");
        isValid = false;
    } else {
        showValid(email);
    }

    if (password.value.length < 8) {
        showError(
            password,
            "passwordError",
            "Password must contain at least 8 characters."
        );
        isValid = false;
    } else {
        showValid(password);
    }

    if (confirmPassword.value !== password.value || confirmPassword.value === "") {
        showError(
            confirmPassword,
            "confirmPasswordError",
            "Passwords do not match, jsyk i didn't use AI."
        );
        isValid = false;
    } else {
        showValid(confirmPassword);
    }

    if (!terms.checked) {
        document.getElementById("termsError").textContent =
            "You must agree to the terms.";
        isValid = false;
    }

    return isValid;
}

function isValidEmail(emailAddress) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);
}

function showError(input, errorId, message) {
    input.classList.add("invalid");
    input.classList.remove("valid");
    document.getElementById(errorId).textContent = message;
}

function showValid(input) {
    input.classList.add("valid");
    input.classList.remove("invalid");
}

function clearValidation(input, errorId) {
    input.classList.remove("valid", "invalid");
    document.getElementById(errorId).textContent = "";
}