// ================================
// Smooth reveal animation
// ================================

const revealElements = document.querySelectorAll(
    ".game-container, .about-card, .technology, .cta-card"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.1
    }
);


revealElements.forEach((element) => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(element);

});


// ================================
// Current year
// ================================

const year = document.querySelector(
    "footer p:last-child"
);

if (year) {

    year.textContent =
        `© ${new Date().getFullYear()}`;

}


// ================================
// Scratch loading message
// ================================

const iframe = document.querySelector(
    ".scratch-wrapper iframe"
);

if (iframe) {

    iframe.addEventListener(
        "load",
        () => {

            console.log(
                "Scratch game loaded successfully."
            );

        }
    );

}