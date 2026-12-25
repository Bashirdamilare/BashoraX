
/* ==========================================
   BASHORAX — MAIN JAVASCRIPT
   ========================================== */

document.documentElement.classList.add("js-ready");


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.querySelector("[data-current-year]");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// MOBILE NAVIGATION

const menuButton = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {

    function closeMenu() {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
    }

    menuButton.addEventListener("click", () => {

        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Open navigation" : "Close navigation"
        );

        navigation.classList.toggle("is-open", !isOpen);
    });


    // Close after selecting a navigation link

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Close with Escape key

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
            menuButton.focus();
        }

    });


    // Close when clicking outside the navigation

    document.addEventListener("click", event => {

        const clickedInside =
            navigation.contains(event.target) ||
            menuButton.contains(event.target);

        if (!clickedInside) {
            closeMenu();
        }

    });

}


// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("is-visible");

    });

}


// REDUCED MOTION FALLBACK

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (prefersReducedMotion.matches) {

    revealElements.forEach(element => {

        element.classList.add("is-visible");

    });

}


// INITIALISE

console.log("BashoraX portfolio initialised successfully.");
