import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { renderMentionsPanel } from "./components/mentions.js";
import { renderRgpdPanel } from "./components/rgpd.js";
import { renderCookiesPanel } from "./components/cookies.js";
import {renderContact } from "./components/contact.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Rendu des composants Header et Footer
  renderHeader(document.getElementById("header-container"));
  renderFooter(document.getElementById("footer-container"));
  renderContact(document.getElementById("contact-container"));

  // 2. Injection des 3 onglets légaux dans la modale
  const mentionsPanel = document.querySelector('[data-panel="mentions"]');
  const rgpdPanel = document.querySelector('[data-panel="rgpd"]');
  const cookiesPanel = document.querySelector('[data-panel="cookies"]');

  if (mentionsPanel) mentionsPanel.innerHTML = renderMentionsPanel();
  if (rgpdPanel) rgpdPanel.innerHTML = renderRgpdPanel();
  if (cookiesPanel) cookiesPanel.innerHTML = renderCookiesPanel();

  // 3. Gestion du menu mobile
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

  // 4. Pré-sélection automatique du service lorsqu'on clique sur une carte ou un lien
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

  // 5. Utilitaire de notification
  const showNotification = (container, message, type = "success") => {
    if (!container) return;
    container.innerHTML = `
      <div class="notification notification-${type}">
        ${message}
      </div>
    `;
  };

  // 6. Gestion du formulaire de contact principal
  const form = document.getElementById("project-form");
  const notificationContainer = document.getElementById("notification-container");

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

  // 7. Gestion du formulaire newsletter dans le footer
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

  // 8. Gestion de la modale légale à mini-onglets
  const legalModal = document.getElementById("legal-modal");
  const legalCloseBtn = document.getElementById("legal-close-btn");
  const legalTabs = Array.from(document.querySelectorAll(".legal-tab"));
  const legalPanels = Array.from(document.querySelectorAll(".legal-panel"));

  const setLegalTab = (tabName) => {
    legalTabs.forEach((tab) => {
      const isActive = tab.dataset.tab === tabName;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    legalPanels.forEach((panel) => {
      const isActive = panel.dataset.panel === tabName;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });
  };

  const openLegalModal = (tabName = "mentions") => {
    if (!legalModal) return;
    setLegalTab(tabName);
    legalModal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLegalModal = () => {
    if (!legalModal) return;
    legalModal.hidden = true;
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-legal]");
    if (trigger) {
      event.preventDefault();
      event.stopPropagation();
      openLegalModal(trigger.dataset.openLegal || "mentions");
      return;
    }

    if (event.target.closest("[data-close-legal]")) {
      closeLegalModal();
    }
  });

  legalTabs.forEach((tab) => {
    tab.addEventListener("click", () => setLegalTab(tab.dataset.tab));
  });

  if (legalCloseBtn) {
    legalCloseBtn.addEventListener("click", closeLegalModal);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && legalModal && !legalModal.hidden) {
      closeLegalModal();
    }
  });
});

/*REUNION ISLAND 3D */

import { initReunionScene } from "./components/reunionisland/reunion-3d.js";

// Dans DOMContentLoaded :
const reunionContainer = document.getElementById("reunion-3d-canvas");
if (reunionContainer) {
  initReunionScene(reunionContainer);
}
