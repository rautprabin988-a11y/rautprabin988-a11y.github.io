/* Liquid scroll transition: sections softly compress as the next section enters. */
(() => {
  const sections = [...document.querySelectorAll("main > section.section")];
  if (sections.length < 2) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;

  function update() {
    frame = 0;
    if (reducedMotion.matches) {
      sections.forEach(section => {
        section.style.removeProperty("--liquid-progress");
        section.style.removeProperty("--liquid-radius");
        section.style.removeProperty("--liquid-scale");
        section.style.removeProperty("--liquid-lift");
      });
      return;
    }

    const viewport = window.innerHeight || document.documentElement.clientHeight;
    sections.forEach((section, index) => {
      const next = sections[index + 1];
      if (!next) return;
      const nextTop = next.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, (viewport - nextTop) / (viewport * 0.82)));
      section.style.setProperty("--liquid-progress", progress.toFixed(3));
      section.style.setProperty("--liquid-radius", (progress * 46).toFixed(1) + "px");
      section.style.setProperty("--liquid-scale", (1 - progress * 0.075).toFixed(4));
      section.style.setProperty("--liquid-lift", (progress * -12).toFixed(1) + "px");
    });
  }

  function requestUpdate() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  reducedMotion.addEventListener?.("change", requestUpdate);
  update();
})();