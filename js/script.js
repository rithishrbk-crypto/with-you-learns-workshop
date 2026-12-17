(function () {
  const cfg = window.SITE_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const syllabus = [
    ["Understanding Artificial Intelligence", ["What is AI and Generative AI?", "How AI works in everyday life", "Types of AI tools", "Opportunities and limitations"]],
    ["AI Tools & Prompt Engineering", ["Explore AI assistants", "Write effective prompts", "Generate ideas, summaries and solutions", "Research and information gathering"]],
    ["AI for Students, Careers & Productivity", ["Study assistance and exam preparation", "Resume and cover letter creation", "Interview preparation", "Emails, reports and professional writing", "Daily task organization"]],
    ["AI for Business & Digital Marketing", ["Business ideas and marketing strategies", "Social media posts and captions", "Promotional posters and advertisements", "Product descriptions", "Customer communication and support"]],
    ["AI Image, Design & Presentations", ["Generate images using AI", "Create posters and graphics", "Prepare presentations", "Convert ideas into visual content"]],
    ["AI Productivity & Automation", ["Understand AI-powered workflows", "Explore repetitive-task automation", "Discover tools for everyday work", "Responsible AI and data privacy"]],
    ["Hands-on AI Challenge & Q&A", ["Complete a practical AI activity", "Solve a student or business challenge", "Interactive quiz", "Questions and answers"]]
  ];
  const list = $("#syllabus-list");
  if (list) list.innerHTML = syllabus.map((s, i) => `
    <li class="syl reveal">
      <span class="syl-n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <div><h3 class="font-display text-xl md:text-2xl leading-snug">${s[0]}</h3>
      <ul class="mt-2 flex flex-wrap gap-2">${s[1].map(t => `<li class="chip">${t}</li>`).join("")}</ul></div>
    </li>`).join("");

  // Count down to local midnight at the start of 10 January 2027.
  const countdown = $("#countdown");
  const countdownLabel = $("#countdown-label");
  if (countdown && countdownLabel) {
    const target = new Date(2027, 0, 10).getTime();
    const units = {
      days: 86400,
      hours: 3600,
      minutes: 60,
      seconds: 1
    };
    let countdownInterval;
    function updateCountdown() {
      let remaining = Math.max(0, Math.floor((target - Date.now()) / 1000));
      Object.entries(units).forEach(([unit, seconds]) => {
        const value = Math.floor(remaining / seconds);
        remaining %= seconds;
        const output = $(`[data-countdown="${unit}"]`, countdown);
        if (output) output.textContent = String(value).padStart(2, "0");
      });
      if (target <= Date.now()) {
        countdownLabel.textContent = "The workshop date has arrived.";
        if (countdownInterval) clearInterval(countdownInterval);
      }
    }
    updateCountdown();
    if (target > Date.now()) countdownInterval = setInterval(updateCountdown, 1000);
  }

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
