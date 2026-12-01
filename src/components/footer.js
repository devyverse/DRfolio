export function renderFooter(container) {
    if (!container) return;

    const currentYear = Math.max(2026, new Date().getFullYear());

    container.innerHTML = `
        <footer id="footer" class="site-footer devreal-footer">
            <div class="footer-container">

                <!-- HAUT DU FOOTER (Grille principale) -->
                <div class="footer-grid">

                    <!-- Colonne 1 : Identité & Présentation -->
                    <div class="footer-col footer-brand-col">
                        <div class="logo" id="logo-footer">DEVREAL</div>
                        <p class="logo-footer-ss">Web application &amp; mobile</p>
                        <p class="footer-desc">
                            Développeur Full-Stack &amp; automatisation. Je conçois des solutions simples, élégantes et durables.
                        </p>
                        <ul class="footer-links">
                            <li><a href="#hero">Accueil</a></li>
                            <li><a href="#mindset">Mindset</a></li>
                            <li><a href="#projects">Projets</a></li>
                            <li><a href="#story">Mon histoire</a></li>
                        </ul>
                    </div>

                    <!-- Colonne 2 : Contact & Liens directs -->
                    <div class="footer-col">
                        <h4 class="footer-heading">Contact</h4>
                        <p class="footer-subtext">
                            Un projet en tête ou besoin d'échanger ? Parlons-en simplement.
                        </p>
                        <ul class="footer-links">
                            <li>
                                <a href="mailto:devreal.pro@gmail.com">✉️ devreal.pro@gmail.com</a>
                            </li>
                            <li>
                                <a href="https://github.com/devyverse" target="_blank" rel="noopener noreferrer">💻 GitHub (@devyverse)</a>
                            </li>
                            <li>
                                <a href="#contact">📩 Formulaire / Contact</a>
                            </li>
                        </ul>
                    </div>

                    <!-- Colonne 3 : Spécialités & Projets -->
                    <div class="footer-col">
                        <h4 class="footer-heading">Focus &amp; Stack</h4>
                        <ul class="footer-links">
                            <li><a href="#projects">🌐 Web &amp; Interfaces</a></li>
                            <li><a href="#projects">📱 Applications Mobiles</a></li>
                            <li><a href="#projects">⚙️ C / Systèmes &amp; Automation</a></li>
                            <li><a href="#hobbies">🏸 Badminton &amp; Rock</a></li>
                        </ul>
                    </div>

                    <!-- Colonne 4 : Veille / Newsletter & Réseaux -->
                    <div class="footer-col footer-newsletter-col">
                        <div class="footer-newsletter-title">
                            <span>⚡</span>
                            <span>Recevoir les nouveautés &amp; projets DEVREAL :</span>
                        </div>

                        <form
                            onsubmit="event.preventDefault(); alert('Merci pour votre inscription ! À très vite.');"
                            class="footer-newsletter-form"
                        >
                            <input
                                type="email"
                                placeholder="votre.email@exemple.com"
                                required
                                aria-label="Email newsletter"
                                class="footer-input"
                            />
                            <button
                                type="submit"
                                class="footer-submit-btn"
                            >
                                S'inscrire
                            </button>
                        </form>
                        <p class="footer-hint">Notes techniques, nouveaux projets et retours d'expérience occasionnels.</p>

                        <!-- Réseaux Sociaux -->
                        <div class="footer-socials-wrap">
                            <div class="footer-socials-label">Réseaux</div>
                            <div class="footer-socials">
                                <a href="https://github.com/devyverse" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="footer-social-link">
                                    <svg class="icon-nav" aria-hidden="true">
                                        <use href="#icon-github"></use>
                                    </svg>
                                </a>
                                <a href="https://instagram.com/devpro.official" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="footer-social-link">
                                    <svg class="icon-nav" aria-hidden="true">
                                        <use href="#icon-instagram"></use>
                                    </svg>
                                </a>
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="footer-social-link">
                                    <svg class="icon-nav" aria-hidden="true">
                                        <use href="#icon-facebook"></use>
                                    </svg>
                                </a>
                                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" aria-label="Discord" class="footer-social-link">
                                    <svg class="icon-nav" aria-hidden="true">
                                        <use href="#icon-discord"></use>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                <!-- BANDEAU SIGNATURE -->
                <div class="footer-statement">
                    <h3>Simplicité, clarté et solutions durables</h3>
                    <p>
                        DEVREAL — Conception d'outils et d'interfaces pensés pour durer, sans superflu.
                    </p>
                </div>

                <!-- BAS DU FOOTER (Mentions légales & Copyright) -->
                <div class="footer-bottom">
                    <div class="footer-lk">
                        <a class="footer-lk-legale" href="#mentionlegale">Mentions légales</a>
                        <span class="footer-sep">•</span>
                        <a class="footer-lk-legale" href="#confidential">Politique de confidentialité</a>
                        <span class="footer-sep">•</span>
                        <a class="footer-lk-legale" href="#rgpd">RGPD</a>
                    </div>

                    <span id="copyright">&copy; DEVREAL ${currentYear} - All rights reserved</span>
                </div>

            </div>
        </footer>
    `;
}
