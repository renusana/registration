// add valid form

const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = form.querySelectorAll("input");
    const errors = form.querySelectorAll(".error");

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    errors.forEach(e => e.innerText = "");

    let valid = true;

    if (name.value.trim() === "") {
        errors[0].innerText = "Name is required";
        valid = false;
    }

    if (email.value.trim() === "") {
        errors[1].innerText = "Email is required";
        valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        errors[1].innerText = "Invalid email format";
        valid = false;
    }

    if (password.value === "") {
        errors[2].innerText = "Password is required";
        valid = false;
    }

    if (confirmPassword.value === "") {
        errors[3].innerText = "Confirm your password";
        valid = false;
    } else if (password.value !== confirmPassword.value) {
        errors[3].innerText = "Passwords do not match";
        valid = false;
    }

    if (!terms.checked) {
        errors[4].innerText = "You must accept the terms";
        valid = false;
    }

    if (valid) {
        const overlay = document.getElementById("successOverlay");
        overlay.classList.add("active");

        setTimeout(() => {
            form.reset();
        }, 800);
    }

});
