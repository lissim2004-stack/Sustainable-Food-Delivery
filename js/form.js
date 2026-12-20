

// Newsletter form submission
const newsletterForm = document.querySelector(".newsletter-form");
const formStatus = document.querySelector(".form-status");

newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.textContent =
        "Thank you! This is a demo. No subscription has been created.";

    newsletterForm.reset();
});