export function renderHeader(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="navbar-inner">
      <a href="#hero" class="logo" aria-label="Accueil DEVREAL">
        <span class="logo-mark">D</span>
        <span class="logo-text">DEVREAL</span>
      </a>

      <button class="mobile-menu-button" id="mobile-menu-btn" type="button" aria-label="Ouvrir le menu" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="nav-menu" id="nav-menu" aria-label="Navigation principale">
        <ul>
          <li><a href="#hero">Accueil</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#projects">Réalisations</a></li>
          <li><a href="#methode">Méthode</a></li>
          <li><a href="#contact" class="nav-cta">Je me lance !</a></li>
        </ul>
      </nav>
    </div>
  `;
}
