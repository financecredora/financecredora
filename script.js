// =====================================
// Finance Credora - script.js
// =====================================

document.addEventListener("DOMContentLoaded", () => {

```
// ===============================
// Auto Year
// ===============================
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ===============================
// WhatsApp Configuration
// ===============================
const phone = "919912239929";

const message =
    "Hello Finance Credora! I would like to know more about your services.";

const whatsappLink =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

// ===============================
// Apply WhatsApp Link to Buttons
// ===============================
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

// ===============================
// Reveal On Scroll Animation
// ===============================
const revealElements =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }

            });

        },

        {
            threshold: 0.12
        }

    );

revealElements.forEach(element => {
    observer.observe(element);
});

// ===============================
// Hero Smooth Entrance
// ===============================
const hero =
    document.querySelector(".hero");

if (hero) {

    hero.style.opacity = "0";
    hero.style.transform = "translateY(20px)";

    setTimeout(() => {

        hero.style.transition =
            "all 0.8s ease";

        hero.style.opacity = "1";

        hero.style.transform =
            "translateY(0)";

    }, 150);

}

// ===============================
// Poster Image Fallback
// ===============================
const posterImage =
    document.querySelector(".poster img");

if (posterImage) {

    posterImage.addEventListener(
        "error",
        () => {

            posterImage.src =
                "bg-financecredora.jpg";

        }
    );

}

// ===============================
// Floating WhatsApp Hover Effect
// ===============================
const floatingButton =
    document.getElementById("wh-float");

if (floatingButton) {

    floatingButton.addEventListener(
        "mouseenter",
        () => {

            floatingButton.style.transform =
                "scale(1.08)";

        }
    );

    floatingButton.addEventListener(
        "mouseleave",
        () => {

            floatingButton.style.transform =
                "scale(1)";

        }
    );

}

// ===============================
// Copy Phone Number on Double Click
// ===============================
const phoneLinks =
    document.querySelectorAll(
        'a[href^="tel:"]'
    );

phoneLinks.forEach(link => {

    link.addEventListener(
        "dblclick",
        async () => {

            try {

                await navigator.clipboard.writeText(
                    "9912239929"
                );

                alert(
                    "Phone number copied successfully!"
                );

            } catch (error) {

                console.log(error);

            }

        }
    );

});

// ===============================
// Console Branding
// ===============================
console.log(
    "%cFinance Credora",
    "color:#25D366;font-size:20px;font-weight:bold;"
);

console.log(
    "%cDeveloped by Hari Vejandla",
    "color:#0b6df0;font-size:14px;"
);
```

});
