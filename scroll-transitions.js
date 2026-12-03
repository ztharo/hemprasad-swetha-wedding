(() => {
  if (window.__weddingScrollFx) return;          // never run twice
  window.__weddingScrollFx = true;

  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sections that must NOT be animated (hero, overlays, header/footer, dialogs)
  const SKIP = "#home, #venue, .blessings-section, #top, header, nav, footer, dialog, [role=dialog], [aria-modal=true]";

  // 1) Gold progress line + venue parallax
  const bar = document.createElement("div");
  bar.className = "sr-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  const parallax = reduce ? [] : [...document.querySelectorAll("#venue img")];
  parallax.forEach(el => el.classList.add("sr-par"));

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = root.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      parallax.forEach(el => {
        const r = el.getBoundingClientRect();
        const offset = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.setProperty("--sr-py", (offset * -40).toFixed(1) + "px");
      });
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  if (reduce || !("IntersectionObserver" in window)) return;

  // 2) Pick the top-level content sections
  const sections = [...document.querySelectorAll("section")].filter(s =>
    !s.matches(SKIP) &&
    !s.closest(SKIP) &&
    !s.parentElement.closest("section") &&
    getComputedStyle(s).position !== "fixed"
  );
  if (!sections.length) return;

  // 3) Mark content inside each section (outermost blocks only, so nothing animates twice)
  const ITEM = "h1,h2,h3,h4,p,ul,ol,form,blockquote,article,figure,a[class],button";
  sections.forEach(sec => {
    sec.classList.add("sr-sec");
    const picked = [];
    sec.querySelectorAll(ITEM).forEach(el => {
      if (!picked.some(p => p.contains(el))) picked.push(el);
    });
    picked.forEach((el, i) => {
      el.classList.add("sr-item");
      el.style.setProperty("--sr-i", Math.min(i, 10));
    });
    sec.querySelectorAll("img").forEach((img, i) => {
      img.classList.add("sr-img");
      img.style.setProperty("--sr-i", Math.min(i, 6));
    });
  });

  root.classList.add("sr-on");

  // 4) Reveal each section once, then hand control back to the site's own styles
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const sec = entry.target;
      io.unobserve(sec);
      sec.classList.add("sr-in");
      setTimeout(() => {
        sec.classList.add("sr-done");
        sec.querySelectorAll(".sr-item, .sr-img").forEach(el => {
          el.classList.remove("sr-item", "sr-img");
          el.style.removeProperty("--sr-i");
        });
      }, 2800);
    });
  }, { rootMargin: "0px 0px -15% 0px", threshold: 0 });

  sections.forEach(s => io.observe(s));
})();
