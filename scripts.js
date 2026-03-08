// Zia Woman Store – shared front-end behavior

(function () {
  const body = document.body;
  const page = body.getAttribute("data-page");

  // Language toggle with persistence
  const DEFAULT_LANG = "en";
  const storedLang = window.localStorage
    ? localStorage.getItem("ziaLang")
    : null;
  const initialLang = storedLang === "ur" ? "ur" : DEFAULT_LANG;

  function applyLanguage(lang) {
    body.setAttribute("data-lang", lang);
    if (window.localStorage) {
      localStorage.setItem("ziaLang", lang);
    }
  }

  function setupLanguageToggle() {
    applyLanguage(initialLang);

    const buttons = document.querySelectorAll(".lang-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (!lang) return;
        applyLanguage(lang);
      });
    });
  }

  // Mobile navigation toggle
  function setupNavToggle() {
    const toggle = document.querySelector(".nav-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      body.classList.toggle("nav-open");
    });

    const links = document.querySelectorAll(".site-nav .nav-link");
    links.forEach((link) => {
      link.addEventListener("click", () => {
        body.classList.remove("nav-open");
      });
    });
  }

  // Products filter buttons
  function setupProductFilters() {
    if (page !== "products") return;
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".product-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";

        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        cards.forEach((card) => {
          const category = card.getAttribute("data-category") || "";
          const shouldShow =
            filter === "all" || (category && category === filter);
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });

    // Gentle pulse for deal-of-the-day
    const dealCard = document.querySelector(
      '.product-card[data-highlight="deal"]'
    );
    if (dealCard) {
      dealCard.classList.add("is-pulsing");
    }
  }

  // Tips carousel with auto-rotation
  function setupTipsCarousel() {
    if (page !== "tips") return;
    const carousel = document.querySelector(".tips-carousel");
    if (!carousel) return;

    const slides = carousel.querySelectorAll(".tip-slide");
    const prevBtn = carousel.querySelector(".carousel-control.prev");
    const nextBtn = carousel.querySelector(".carousel-control.next");
    if (!slides.length || !prevBtn || !nextBtn) return;

    let current = 0;
    let timer = null;
    const INTERVAL = 5000;

    function showSlide(index) {
      const total = slides.length;
      current = (index + total) % total;
      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === current);
      });
    }

    function next() {
      showSlide(current + 1);
    }

    function prev() {
      showSlide(current - 1);
    }

    function startAuto() {
      if (timer) return;
      timer = window.setInterval(next, INTERVAL);
    }

    function stopAuto() {
      if (!timer) return;
      window.clearInterval(timer);
      timer = null;
    }

    nextBtn.addEventListener("click", () => {
      stopAuto();
      next();
      startAuto();
    });

    prevBtn.addEventListener("click", () => {
      stopAuto();
      prev();
      startAuto();
    });

    // Pause on hover / focus for better control
    ["mouseenter", "focusin"].forEach((evt) => {
      carousel.addEventListener(evt, stopAuto);
    });
    ["mouseleave", "focusout"].forEach((evt) => {
      carousel.addEventListener(evt, startAuto);
    });

    showSlide(0);
    startAuto();
  }

  // Contact form simple validation
  function setupContactForm() {
    if (page !== "about") return;
    const form = document.getElementById("contact-form");
    if (!form) return;
    const statusEl = form.querySelector(".form-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!statusEl) return;

      const name = form.elements["name"]?.value.trim();
      const phone = form.elements["phone"]?.value.trim();
      const message = form.elements["message"]?.value.trim();

      if (!name || !phone || !message) {
        statusEl.textContent =
          "Please fill in your name, phone/WhatsApp and message.";
        statusEl.classList.remove("ok");
        statusEl.classList.add("error");
        return;
      }

      if (phone.length < 8) {
        statusEl.textContent =
          "Please enter a valid phone or WhatsApp number.";
        statusEl.classList.remove("ok");
        statusEl.classList.add("error");
        return;
      }

      statusEl.textContent =
        "Thank you! Your message is ready to be sent. Connect this form to WhatsApp or email later.";
      statusEl.classList.remove("error");
      statusEl.classList.add("ok");

      // Keep the data in fields so the user can still copy it.
    });
  }

  // Initialize all behaviors
  document.addEventListener("DOMContentLoaded", () => {
    setupLanguageToggle();
    setupNavToggle();
    setupProductFilters();
    setupTipsCarousel();
    setupContactForm();
  });
})();

