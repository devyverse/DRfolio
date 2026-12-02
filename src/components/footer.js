export function renderFooter(container) {
  if (!container) return;

  const currentYear = Math.max(2026, new Date().getFullYear());

  container.innerHTML = `
    <footer id="footer" class="site-footer devreal-footer">
      <div class="footer-container">

        <div class="footer-grid">
          <!-- Colonne 1 : Identité & Navigation -->
          <div class="footer-col footer-brand-col">
            <a href="#hero" class="logo" id="logo-footer">
              <span class="logo-mark">D</span>
              <span class="logo-text">DEVREAL</span>
            </a>
            <p class="logo-footer-ss">Développement · Systèmes · Automatisation</p>
            <p class="footer-desc">
              Conception de sites web performants et d'outils d'automatisation fiables pour les TPE, indépendants et équipes.
            </p>
            <ul class="footer-links">
              <li><a href="#hero">Accueil</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Réalisations</a></li>
              <li><a href="#methode">Méthode</a></li>
            </ul>
          </div>

          <!-- Colonne 2 : Contact & Liens directs -->
          <div class="footer-col">
            <h4 class="footer-heading">Contact</h4>
            <p class="footer-subtext">
              Un projet en tête ou une tâche répétitive à simplifier ? Parlons-en simplement.
            </p>
            <ul class="footer-links">
              <li><a href="mailto:devreal.pro@gmail.com">✉️ devreal.pro@gmail.com</a></li>
              <li><a href="https://www.linkedin.com/company/devreal-official/" target="_blank" rel="noopener noreferrer">💼 LinkedIn (DEVREAL)</a></li>
              <li><a href="https://www.instagram.com/devreal.pro/" target="_blank" rel="noopener noreferrer">📸 Instagram (@devreal.pro)</a></li>
              <li><a href="https://www.facebook.com/profile.php?id=61596780105986" target="_blank" rel="noopener noreferrer">🌐 Facebook DEVREAL</a></li>
              <li><a href="#contact">📩 Formulaire de contact</a></li>
            </ul>
          </div>

          <!-- Colonne 3 : Offres & Focus -->
          <div class="footer-col">
            <h4 class="footer-heading">Expertises</h4>
            <ul class="footer-links">
              <li><a href="#services" data-service="Création / Refonte de Site Web">🌐 Sites Web &amp; Landing Pages</a></li>
              <li><a href="#services" data-service="Automatisation & Outils Métiers">⚙️ Automatisation &amp; Outils Métiers</a></li>
              <li><a href="#services" data-service="Organisation Numérique & Conseil">🛡️ Organisation &amp; RGPD</a></li>
              <li><a href="#projects">🧩 Cas d'usage &amp; Projets</a></li>
            </ul>
          </div>

          <!-- Colonne 4 : Veille / Newsletter & Réseaux -->
          <div class="footer-col footer-newsletter-col">
            <div class="footer-newsletter-title">
              <span>⚡</span>
              <span>Recevoir les nouveautés &amp; projets DEVREAL :</span>
            </div>

            <form id="newsletter-form" class="footer-newsletter-form" novalidate>
              <input
                type="email"
                id="newsletter-email"
                placeholder="votre.email@exemple.com"
                required
                aria-label="Email newsletter"
                class="footer-input"
              />
              <button type="submit" class="footer-submit-btn">
                S'inscrire
              </button>
            </form>
            <div id="newsletter-feedback" aria-live="polite"></div>
            <p class="footer-hint">Retours d'expérience, outils utiles et actualités occasionnelles.</p>

            <div class="footer-socials-wrap">
              <div class="footer-socials-label">Réseaux</div>
              <div class="footer-socials">
                <a href="https://www.linkedin.com/company/devreal-official/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="footer-social-link">
                  in
                </a>
                <a href="https://www.instagram.com/devreal.pro/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="footer-social-link">
                  IG
                </a>
                <a href="https://www.facebook.com/profile.php?id=61596780105986" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="footer-social-link">
                  FB
                </a>
                <a href="https://github.com/devyverse" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="footer-social-link">
                  GH
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="footer-statement">
          <h3>Simplicité, clarté et solutions durables</h3>
          <p>
            DEVREAL — Des outils numériques pensés pour faire gagner du temps au quotidien, sans complexité inutile.
          </p>
        </div>

        <div class="footer-bottom">
          <div class="footer-lk">
            <a class="footer-lk-legale" href="#mentions-legales" data-open-legal="mentions">Mentions légales</a>
            <span class="footer-sep">•</span>
            <a class="footer-lk-legale" href="#rgpd" data-open-legal="rgpd">RGPD</a>
            <span class="footer-sep">•</span>
            <a class="footer-lk-legale" href="#cookies" data-open-legal="cookies">Cookies</a>
          </div>

          <span id="copyright">&copy; DEVREAL ${currentYear} - All rights reserved</span>
        </div>

      </div>
    </footer>
  `;
}
