document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("lightbox");
  const modalImg = document.getElementById("lightbox-img");

  if (modal && modalImg) {
    document.querySelectorAll(".shot img").forEach((img) => {
      img.addEventListener("click", () => {
        modalImg.src = img.src;
        modal.classList.add("open");
      });
    });

    modal.addEventListener("click", () => {
      modal.classList.remove("open");
    });
  }

  /**
   * Smart Self-Adapting Runtime Layout Engine:
   * Automatically measures real DOM container widths, paddings, and gaps
   * across any desktop/tablet/mobile viewport or zoom level so elements
   * never wrap awkwardly, stretch unequally, or overflow horizontally.
   */
  function applySmartRuntimeLayout() {
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const root = document.documentElement;

    // 1. Auto-tune container max-width for the current screen size
    let wrapMax;
    if (vw >= 1600) {
      wrapMax = Math.min(1360, vw - 80);
    } else if (vw >= 1280) {
      wrapMax = Math.min(1240, vw - 56);
    } else if (vw >= 920) {
      wrapMax = Math.max(860, vw - 44);
    } else {
      wrapMax = vw;
    }

    if (vw >= 920) {
      root.style.setProperty("--wrap-max", wrapMax + "px");
    } else {
      root.style.removeProperty("--wrap-max");
    }

    // 2. Measure real .shots container inner width & gaps at runtime
    const shotsEl = document.querySelector(".shots");
    const cards = document.querySelectorAll(".shot");
    if (shotsEl && cards.length > 0) {
      const cs = getComputedStyle(shotsEl);
      const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      const borderX = parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
      const gap = parseFloat(cs.columnGap || cs.gap) || 16;
      const innerW = Math.max(240, shotsEl.clientWidth - padX - borderX);

      let cols;
      if (vw >= 1160) {
        cols = Math.min(5, cards.length); // All 5 cards in 1 balanced row on desktop
      } else if (vw >= 781) {
        cols = 3; // Balanced 3+2 grid on small laptops/tablets
      } else {
        cols = 2; // Balanced 2-column grid on mobile
      }

      const rawCardW = Math.floor((innerW - gap * (cols - 1) - 4) / cols);
      const cardW = vw <= 780 ? Math.max(128, rawCardW) : Math.max(168, Math.min(230, rawCardW));
      root.style.setProperty("--shot-w", cardW + "px");
    }

    // 3. Runtime horizontal-overflow self-healing guard
    if (document.documentElement.scrollWidth > window.innerWidth && vw >= 920) {
      const safeMax = Math.max(760, window.innerWidth - 36);
      root.style.setProperty("--wrap-max", safeMax + "px");
    }
  }

  let rafId = 0;
  function scheduleLayout() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(applySmartRuntimeLayout);
  }

  applySmartRuntimeLayout();
  window.addEventListener("resize", scheduleLayout);
  window.addEventListener("orientationchange", scheduleLayout);
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(scheduleLayout);
    ro.observe(document.documentElement);
  }
});
