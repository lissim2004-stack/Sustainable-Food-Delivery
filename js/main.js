

    // Navigation menu

const menuButton = document.querySelector(".menu-button");
const closeMenuButton = document.querySelector(".close-menu");
const navigationMenu = document.querySelector(".navigation-menu");
const menuOverlay = document.querySelector(".menu-overlay");

// Open navigation menu

function openMenu() {
    navigationMenu.hidden = false;
    menuOverlay.hidden = false;
    menuButton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeMenuButton.focus();
}

// Close navigation menu

function closeMenu() {
    navigationMenu.hidden = true;
    menuOverlay.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    menuButton.focus();
}

// Menu event listeners

menuButton.addEventListener("click", openMenu);
closeMenuButton.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", closeMenu);

// Keyboard navigation and accessibility

document.addEventListener("keydown", (event) => {
    if (navigationMenu.hidden) {
        return;
    }
    if (event.key === "Escape") {
        closeMenu();
    }
    if (event.key === "Tab") {
        const focusableElements =
            navigationMenu.querySelectorAll("a[href], button");

        const firstElement = focusableElements[0];
        const lastElement =
            focusableElements[focusableElements.length - 1];
        
        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    }
});