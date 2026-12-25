
/* ==========================================
   BASHORAX — INTERACTION ENHANCEMENTS
   ========================================== */


// HEADER SCROLL EFFECT

const header = document.querySelector(".site-header");

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 25) {

        header.classList.add("is-scrolled");

    } else {

        header.classList.remove("is-scrolled");

    }

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll(
    "main section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".primary-navigation a[href^='#']"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {

                        const isActive =
                            link.getAttribute("href") ===
                            `#${entry.target.id}`;

                        link.classList.toggle(
                            "active",
                            isActive
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-30% 0px -60% 0px"
        }
    );


    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}

console.log("BashoraX interactions loaded.");
