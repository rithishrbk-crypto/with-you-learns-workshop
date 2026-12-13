(function () {
  const cfg = window.SITE_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Future workshops: add entries here and they render in the syllabus section.
  const syllabus = [
    ["Introduction to Artificial Intelligence", ["What is AI?", "AI in everyday life", "How AI helps students"]],
    ["AI as a Study Assistant", ["Understand difficult subjects", "Summarize lessons", "Generate practice questions"]],
    ["AI Image Generation", ["Generate creative images", "Create characters and illustrations", "Learn image prompting"]],
    ["AI Poster & Graphic Design", ["Create school event posters", "Design invitations", "Create awareness campaigns"]],
    ["AI Presentation Creator", ["Generate presentation outlines", "Create impressive slides", "Improve school projects"]],
    ["AI Mini-Game Development", ["Generate game ideas", "Create basic game code with AI", "Build a simple browser-based mini-game"]],
    ["Hands-on AI Creative Challenge", ["Theme: SAVE OUR PLANET"]],
    ["Interactive AI Quiz & Q&A", ["Test what you learned", "Ask your questions live"]]
  ];
  const list = $("#syllabus-list");
  if (list) list.innerHTML = syllabus.map((s, i) => `
    <li class="syl reveal">
      <span class="syl-n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <div><h3 class="font-display text-xl md:text-2xl leading-snug">${s[0]}</h3>
      <ul class="mt-2 flex flex-wrap gap-2">${s[1].map(t => `<li class="chip">${t}</li>`).join("")}</ul></div>
    </li>`).join("");

  // Toast
  const toast = $("#toast");
  let tt;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 4500);
  }

  // Register + WhatsApp links
  $$("[data-register]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    if (!cfg.GOOGLE_FORM_URL) return showToast("Registration link coming soon. Add GOOGLE_FORM_URL in js/config.js.");
    window.open(cfg.GOOGLE_FORM_URL, "_blank", "noopener");
  }));
  $$("[data-whatsapp]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    if (!cfg.WHATSAPP_NUMBER) return showToast("WhatsApp number not set yet. Add WHATSAPP_NUMBER in js/config.js.");
    const url = "https://wa.me/" + String(cfg.WHATSAPP_NUMBER).replace(/\D/g, "") + "?text=" + encodeURIComponent(cfg.WHATSAPP_MESSAGE || "");
    window.open(url, "_blank", "noopener");
  }));
  $$("[data-instagram]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    if (!cfg.INSTAGRAM_URL) return showToast("Instagram page coming soon.");
    window.open(cfg.INSTAGRAM_URL, "_blank", "noopener");
  }));

  // Mobile menu
  const btn = $("#menu-btn"), menu = $("#mobile-menu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", String(!open));
    menu.inert = !open;
    document.body.classList.toggle("no-scroll", open);
  }
  btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $$("#mobile-menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  addEventListener("resize", () => {
    if (matchMedia("(min-width: 1024px)").matches) setMenu(false);
  });

  // Nav state + back to top
  const nav = $("#nav"), top = $("#to-top");
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 24);
    top.classList.toggle("show", y > 700);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  // Reveal on scroll
  const items = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add("in"));

  // FAQ: one open at a time
  $$("#faq details").forEach(d => d.addEventListener("toggle", () => {
    if (d.open) $$("#faq details").forEach(o => { if (o !== d) o.open = false; });
  }));

  $("#year").textContent = new Date().getFullYear();
  if (window.lucide) lucide.createIcons();
})();
