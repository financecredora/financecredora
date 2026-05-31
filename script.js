// ===============================
// Finance Credora - script.js
// ===============================

// Wait until page fully loads
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // Auto Copyright Year
  // =====================================
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // =====================================
  // WhatsApp Configuration
  // =====================================
  const phone = "919912239929";

  const message =
    "Hello Finance Credora! I would like to know more about your services.";

  const whatsappLink =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  // =====================================
  // Apply WhatsApp Link to Buttons
  // =====================================
  const whatsappButtons = [
    "whatsapp-cta",
    "wh-badge",
    "wh-float"
  ];

  whatsappButtons.forEach(id => {
    const element = document.getElementById(id);

    if (element) {
      element.href = whatsappLink;
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
  });

  // =====================================
  // Reveal On Scroll Animation
  // =====================================
  const revealElements =
    document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, observer) => {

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

  revealElements.forEach(el => {
    observer.observe(el);
  });

  // =====================================
  // Smooth Fade-In for Hero Section
  // =====================================
  const hero = document.querySelector(".hero");

  if (hero) {
    hero.style.opacity = "0";
    hero.style.transform = "translateY(20px)";

    setTimeout(() => {
      hero.style.transition =
        "all 0.8s ease";

      hero.style.opacity = "1";
      hero.style.transform = "translateY(0)";
    }, 200);
  }

  // =====================================
  // Poster Image Fallback
  // =====================================
  const poster =
    document.querySelector(".poster img");

  if (poster) {

    poster.addEventListener("error", () => {

      poster.src =
        "https://via.placeholder.com/400x550?text=Finance+Credora";

    });

  }

  // =====================================
  // Floating WhatsApp Hover Effect
  // =====================================
  const floatBtn =
    document.getElementById("wh-float");

  if (floatBtn) {

    floatBtn.addEventListener("mouseenter", () => {
      floatBtn.style.transform =
        "scale(1.08)";
    });

    floatBtn.addEventListener("mouseleave", () => {
      floatBtn.style.transform =
        "scale(1)";
    });

  }

});
