import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Rendu des composants Header et Footer
  renderHeader(document.getElementById("header-container"));
  renderFooter(document.getElementById("footer-container"));

  // 2. Gestion du menu mobile
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("nav-menu");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Pré-sélection automatique du service lorsqu'on clique sur une carte ou un lien
  const serviceSelect = document.getElementById("service");
  document.querySelectorAll("[data-service]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetService = trigger.getAttribute("data-service");
      if (serviceSelect && targetService) {
        const matchingOption = Array.from(serviceSelect.options).find(
          (opt) => opt.value === targetService
        );
        if (matchingOption) {
          serviceSelect.value = targetService;
        }
      }
    });
  });

  // 4. Gestion du formulaire de contact principal
  const form = document.getElementById("project-form");
  const notificationContainer = document.getElementById("notification-container");

  const showNotification = (container, message, type = "success") => {
    if (!container) return;
    container.innerHTML = `
      <div class="notification notification-${type}">
        ${message}
      </div>
    `;
  };

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name")?.value.trim();
      const email = document.getElementById("email")?.value.trim();
      const service = document.getElementById("service")?.value;
      const message = document.getElementById("message")?.value.trim();

      if (!name || !email || !message) {
        showNotification(
          notificationContainer,
          "Merci de renseigner votre nom, votre e-mail et votre besoin.",
          "error"
        );
        return;
      }

      const subject = encodeURIComponent(`[DEVREAL] Demande : ${service} — ${name}`);
      const body = encodeURIComponent(
        `Bonjour,\n\n` +
        `Nom / Entreprise : ${name}\n` +
        `E-mail de contact : ${email}\n` +
        `Sujet : ${service}\n\n` +
        `Description du besoin :\n${message}\n`
      );

      showNotification(
        notificationContainer,
        `Votre demande est prête. Ouverture de votre messagerie vers <strong>devreal.pro@gmail.com</strong>...`,
        "success"
      );

      window.location.href = `mailto:devreal.pro@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // 5. Gestion du formulaire newsletter dans le footer (sans alert())
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const newsletterInput = document.getElementById("newsletter-email");
      const emailVal = newsletterInput?.value.trim() || "";

      if (!emailVal || !emailVal.includes("@")) {
        showNotification(newsletterFeedback, "Merci d'indiquer une adresse e-mail valide.", "error");
        return;
      }

      showNotification(
        newsletterFeedback,
        "Merci pour votre inscription ! À très vite.",
        "success"
      );
      newsletterForm.reset();
    });
  }
});
