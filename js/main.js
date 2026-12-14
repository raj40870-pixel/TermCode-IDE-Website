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

  function applyDynamicResponsive() {
    const w = window.innerWidth;
    const root = document.documentElement;

    // Fluid container width across all desktop sizes (1024px -> 1920px+)
    if (w >= 1440) {
      root.style.setProperty("--wrap-max", "1300px");
    } else if (w >= 1180) {
      root.style.setProperty("--wrap-max", "1160px");
    } else if (w >= 920) {
      root.style.setProperty("--wrap-max", Math.max(880, w - 48) + "px");
    } else {
      root.style.removeProperty("--wrap-max");
    }

    // Dynamic screenshot card sizing so 5 cards fit cleanly on any screen
    if (w <= 780) {
      const cardW = Math.max(138, Math.floor((w - 66) / 2));
      root.style.setProperty("--shot-w", cardW + "px");
    } else if (w <= 1100) {
      const cardW = Math.max(168, Math.floor((w - 140) / 3));
      root.style.setProperty("--shot-w", Math.min(205, cardW) + "px");
    } else {
      const wrapW = Math.min(w >= 1440 ? 1300 : 1160, w - 48);
      const cardW = Math.floor((wrapW - 190) / 5);
      root.style.setProperty("--shot-w", Math.max(176, Math.min(220, cardW)) + "px");
    }
  }

  applyDynamicResponsive();
  window.addEventListener("resize", applyDynamicResponsive);
});
