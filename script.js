document.addEventListener("DOMContentLoaded", () => {

    // Auto Year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // WhatsApp Configuration
    const phone = "919912239929";

    const message =
        "Hello Finance Credora! I would like to know more about your services.";

    const whatsappLink =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // Apply WhatsApp Link to All Buttons
    const whatsappButtons = [
        "whatsapp-cta",
        "wh-badge",
        "wh-float"
    ];

    whatsappButtons.forEach(id => {

        const button = document.getElementById(id);

        if (button) {

            button.href = whatsappLink;

            button.target = "_blank";

            button.rel = "noopener noreferrer";
        }

    });

    // Reveal Animation
    const revealElements =
        document.querySelectorAll(".reveal");

    const observer =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // Poster Fallback Image
    const poster =
        document.querySelector(".poster img");

    if (poster) {

        poster.addEventListener("error", () => {

            poster.src = "bg-financecredora.jpg";

        });

    }

    // Floating WhatsApp Hover Effect
    const floatingButton =
        document.getElementById("wh-float");

    if (floatingButton) {

        floatingButton.addEventListener("mouseenter", () => {

            floatingButton.style.transform =
                "scale(1.08)";

        });

        floatingButton.addEventListener("mouseleave", () => {

            floatingButton.style.transform =
                "scale(1)";

        });

    }

    // Logo Click -> Scroll To Top
    const logo =
        document.querySelector(".logo");

    if (logo) {

        logo.style.cursor = "pointer";

        logo.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    // Console Branding
    console.log(
        "%cFinance Credora",
        "color:#25D366;font-size:20px;font-weight:bold;"
    );

    console.log(
        "%cDeveloped by Hari Vejandla",
        "color:#0b6df0;font-size:14px;"
    );

});
