
"use strict";

// ==============================
// NEXORA - MAIN JAVASCRIPT
// ==============================

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.setAttribute("aria-expanded", "false");

  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.textContent = "☰";
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// SCROLL REVEAL
const revealItems = document.querySelectorAll(
  ".hero-content, .hero-art, .service-card, .project, .about, .contact"
);

revealItems.forEach(item => {
  item.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// WEB3FORMS CONTACT FORM
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

if (form && statusText) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      statusText.textContent = "لطفاً همه قسمت‌ها را کامل کن.";
      return;
    }

    const submitButton = form.querySelector(
      'button[type="submit"]'
    );

    const originalText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "در حال ارسال...";
    statusText.textContent = "";

    const formData = new FormData();

    formData.append(
      "access_key",
      "250f98a1-bc22-4ce5-b48e-0d4b45c592a9"
    );

    formData.append("name", name);
    formData.append("email", email);
    formData.append("message", message);
    formData.append("subject", "New NEXORA Website Message");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        statusText.textContent =
          "پیام با موفقیت ارسال شد! ممنون از ارتباطت 💜";

        form.reset();
      } else {
        statusText.textContent =
          "ارسال پیام ناموفق بود. لطفاً دوباره تلاش کن.";
      }

    } catch (error) {
      statusText.textContent =
        "خطای اتصال به اینترنت. دوباره تلاش کن.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  });
}
