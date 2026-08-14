document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       CURRENT YEAR
    ================================= */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =================================
       WHATSAPP
    ================================= */

    const phone = "919912239929";

    const message =
        "Hello Finance Credora! I would like to know more about your Card to Cash services.";

    const whatsappURL =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);


    document.querySelectorAll(".wa-link").forEach(function (button) {

        button.setAttribute("href", whatsappURL);

        button.setAttribute("target", "_blank");

        button.setAttribute("rel", "noopener noreferrer");

    });


    /* =================================
       REVEAL ANIMATION
    ================================= */

    const revealElements =
        document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("show");

                            observer.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold:0.12
                }
            );


        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("show");

        });

    }


    /* =================================
       WHATSAPP FLOATING BUTTON
    ================================= */

    const floatingWhatsApp =
        document.getElementById("wh-float");


    if (floatingWhatsApp) {

        floatingWhatsApp.addEventListener(
            "mouseenter",
            function () {

                floatingWhatsApp.style.transform =
                    "scale(1.1)";

            }
        );


        floatingWhatsApp.addEventListener(
            "mouseleave",
            function () {

                floatingWhatsApp.style.transform =
                    "scale(1)";

            }
        );

    }


    /* =================================
       PHONE NUMBER CLICK
    ================================= */

    const phoneNumber =
        document.querySelector(".phone-number");


    if (phoneNumber) {

        phoneNumber.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                window.open(
                    whatsappURL,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

    }


    /* =================================
       POSTER IMAGE FALLBACK
    ================================= */

    const poster =
        document.querySelector(".poster img");


    if (poster) {

        poster.addEventListener(
            "error",
            function () {

                poster.style.display = "none";

            }
        );

    }


    /* =================================
       CONSOLE
    ================================= */

    console.log(
        "Finance Credora website loaded successfully."
    );

});
