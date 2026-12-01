import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";

async function loadSvgSprite(url = "/assets/icons/sprite.svg") {
  if (document.getElementById("devreal-svg-sprite")) return;

  try {
    const response = await fetch(url);
    if (!response.ok) return;

    const svgText = await response.text();
    const wrapper = document.createElement("div");
    wrapper.id = "devreal-svg-sprite";
    wrapper.style.display = "none";
    wrapper.innerHTML = svgText;
    document.body.appendChild(wrapper);
  } catch (err) {
    console.warn("Impossible de charger le sprite SVG :", err);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadSvgSprite("/assets/icons/sprite.svg");

  const headerContainer = document.querySelector("#header-container");
  if (headerContainer) renderHeader(headerContainer);

  const footerContainer = document.querySelector("#footer-container");
  if (footerContainer) renderFooter(footerContainer);
});
