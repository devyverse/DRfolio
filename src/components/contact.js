export function renderContact(container) {
  if (!container) return;

  container.innerHTML = `
     <!-- CONTACT SECTION -->
    <section id="contact" class="section">
      <div class="contact-wrapper">
        <div class="contact-info">
          <span class="section-eyebrow">Contact</span>
          <h2>Parlons de votre projet</h2>
          <p>
            Une idée de site web, une tâche administrative chronophage à automatiser ou une question ?
            Décrivez brièvement votre besoin et je vous réponds sous 24 à 48h.
          </p>

          <div class="contact-direct">
            <div class="contact-item">
              <span class="contact-label">E-mail direct</span>
              <a href="mailto:devreal.pro@gmail.com">devreal.pro@gmail.com</a>
            </div>
            <div class="contact-item">
              <span class="contact-label">Zone d'intervention</span>
              <span>La Réunion (974) &amp; accompagnement à distance</span>
            </div>
            <div class="contact-item">
              <span class="contact-label">Réseaux professionnels</span>
              <div class="social-pills">
                <a href="https://www.linkedin.com/company/devreal-official/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://www.instagram.com/devreal.pro/" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://www.facebook.com/profile.php?id=61596780105986" target="_blank" rel="noopener noreferrer">Facebook</a>
                <a href="https://github.com/devyverse" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </div>

        <div class="contact-form-box" id="form-container">
          <form id="project-form" novalidate>
            <div class="form-group">
              <label for="name">Nom ou entreprise *</label>
              <input type="text" id="name" name="name" placeholder="Ex. : Jean Dupont — Atelier 974" required />
            </div>

            <div class="form-group">
              <label for="email">Adresse e-mail *</label>
              <input type="email" id="email" name="email" placeholder="vous@entreprise.fr" required />
            </div>

            <div class="form-group">
              <label for="service">Sujet principal</label>
              <select id="service" name="service">
                <option value="Création / Refonte de Site Web">Création / Refonte de Site Web</option>
                <option value="Automatisation & Outils Métiers">Automatisation &amp; Outils Métiers</option>
                <option value="Organisation Numérique & Conseil">Organisation Numérique &amp; Conseil</option>
                <option value="Démonstration outil sur mesure">Démonstration outil sur mesure</option>
                <option value="Autre demande">Autre demande</option>
              </select>
            </div>

            <div class="form-group">
              <label for="message">Votre besoin en quelques lignes *</label>
              <textarea id="message" name="message" rows="4" placeholder="Expliquez brièvement votre activité et ce que vous souhaitez améliorer..." required></textarea>
            </div>

            <button type="submit" class="btn-cta full-width">Préparer l'envoi de ma demande</button>
            <div id="notification-container" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>
  `;
}
