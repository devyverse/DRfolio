export function renderHeader(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="logo">
      <a href="#hero">DEVREAL</a>
    </div>

    <nav aria-label="Navigation principale">
      <ul>
        <li>
          <a href="#hero" aria-label="Accueil">
            <svg class="icon-nav" aria-hidden="true">
              <use href="#icon-home"></use>
            </svg>
          </a>
        </li>
        <li>
          <a href="#mindset" aria-label="Mindset">
            <svg class="icon-nav" aria-hidden="true">
              <use href="#icon-lightbulb"></use>
            </svg>
          </a>
        </li>
        <li>
          <a href="#projects" aria-label="Projets">
            <svg class="icon-nav" aria-hidden="true">
              <use href="#icon-suitcase"></use>
            </svg>
          </a>
        </li>
        <li>
          <a href="#story" aria-label="Mon histoire">
            <svg class="icon-nav" aria-hidden="true">
              <use href="#icon-book"></use>
            </svg>
          </a>
        </li>
        <li>
          <a href="#contact" aria-label="Contact">
            <svg class="icon-nav" aria-hidden="true">
              <use href="#icon-envelope"></use>
            </svg>
          </a>
        </li>
      </ul>
    </nav>

    <a href="#contact" class="btn-cta">Je me lance !</a>
  `;
}
