document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Interactive hero phone screenshot switcher (tabs + prev/next arrows + keyboard)
  const stageImg = document.getElementById("stage-img");
  const stageScreen = document.getElementById("stage-screen");
  const stageTitle = document.getElementById("stage-title");
  const stageMeta = document.getElementById("stage-meta");
  const stageTabs = Array.from(document.querySelectorAll(".stage-tab"));
  const stagePrev = document.getElementById("stage-prev");
  const stageNext = document.getElementById("stage-next");

  if (stageImg && stageTabs.length > 0) {
    let activeIdx = Math.max(0, stageTabs.findIndex((t) => t.getAttribute("aria-selected") === "true"));

    function activateStage(index) {
      activeIdx = (index + stageTabs.length) % stageTabs.length;
      const tab = stageTabs[activeIdx];
      const src = tab.getAttribute("data-src");
      const alt = tab.getAttribute("data-alt") || "";
      const title = tab.getAttribute("data-title") || "";
      const meta = tab.getAttribute("data-meta") || "";
      if (!src) return;

      stageTabs.forEach((t, i) => t.setAttribute("aria-selected", String(i === activeIdx)));

      if (stageScreen) stageScreen.classList.add("is-switching");
      window.setTimeout(() => {
        stageImg.src = src;
        stageImg.alt = alt;
        if (stageTitle) stageTitle.textContent = title;
        if (stageMeta) stageMeta.textContent = meta;
        if (stageScreen) stageScreen.classList.remove("is-switching");
      }, 110);
    }

    stageTabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateStage(idx));
    });

    if (stagePrev) stagePrev.addEventListener("click", () => activateStage(activeIdx - 1));
    if (stageNext) stageNext.addEventListener("click", () => activateStage(activeIdx + 1));

    if (stageScreen) {
      stageScreen.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); activateStage(activeIdx - 1); }
        else if (e.key === "ArrowRight") { e.preventDefault(); activateStage(activeIdx + 1); }
      });
    }
  }

  // 3. Lightbox modal for phone preview zoom
  const modal = document.getElementById("lightbox");
  const modalImg = document.getElementById("lightbox-img");
  const modalCaption = document.getElementById("lightbox-caption");
  const modalClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    if (!modal || !modalImg || !src) return;
    modalImg.src = src;
    modalImg.alt = alt || "CodeEditor IDE screenshot";
    if (modalCaption) modalCaption.textContent = alt || "";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (stageScreen && stageImg) {
    stageScreen.addEventListener("click", () => openLightbox(stageImg.src, stageImg.alt));
    stageScreen.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(stageImg.src, stageImg.alt);
      }
    });
  }

  if (modalClose) modalClose.addEventListener("click", closeLightbox);
  document.querySelectorAll("[data-upcoming-shot]").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      if (img) openLightbox(img.src, img.alt);
    });
  });
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeLightbox();
    });
  }

  // 4. Copy SHA-256 button
  const copyBtn = document.getElementById("copy-sha-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const hash = copyBtn.getAttribute("data-hash") || "";
      if (!hash) return;
      try {
        await navigator.clipboard.writeText(hash);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = hash;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      copyBtn.textContent = "Copied";
      copyBtn.classList.add("copied");
      window.setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("copied");
      }, 1800);
    });
  }

  // 5. Filter & search language table
  const filterTabs = document.querySelectorAll(".filter-tab");
  const searchInput = document.getElementById("lang-search");
  const langRows = document.querySelectorAll("#lang-tbody tr");
  const emptyMsg = document.getElementById("lang-empty");

  if (langRows.length > 0) {
    let activeFilter = "all";

    function applyLangFilters() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visibleCount = 0;

      langRows.forEach((row) => {
        const group = row.getAttribute("data-group") || "all";
        const text = row.textContent.toLowerCase();
        const matchesFilter = activeFilter === "all" || group === activeFilter;
        const matchesQuery = !query || text.includes(query);
        const show = matchesFilter && matchesQuery;
        row.style.display = show ? "" : "none";
        if (show) visibleCount++;
      });

      if (emptyMsg) {
        emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
      }
    }

    filterTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter") || "all";
        filterTabs.forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        applyLangFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyLangFilters);
    }
  }
});
