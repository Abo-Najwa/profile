/* ==========================================================================
   Portfolio script (vanilla JavaScript, no build step)
   Edit CONFIG below to change links, contact details, projects and experience.
   Text written directly on the page is edited in index.html.
   ========================================================================== */
"use strict";

const CONFIG = {
  /* Every external URL lives here. An empty string shows "Link coming soon". */
  links: {
    linkedin: "https://www.linkedin.com/in/abdulaziz-alarawi-81b170289/",
    github: "https://github.com/Abo-Najwa",
    rassafah: "https://olayan.work/",
    maintenance: "https://abo-najwa.github.io/maintenance/",
    warehouse: "",
    housekeeping: "",
    quality: ""
  },

  /* Leave empty to hide the card. Anything typed here is public once published. */
  contact: { email: "", phone: "" },

  /* Optional portrait, e.g. "photo.jpg". Empty shows initials. */
  photo: "",

  /* Replace these PDFs with your own CV, or change the paths. */
  cv: {
    en: "Abdulaziz-Al-Oruwi-CV-EN.pdf",
    ar: "Abdulaziz-Al-Oruwi-CV-AR.pdf"
  },

  seo: {
    en: {
      title: "Abdulaziz Ali Al-Oruwi | Accounting & Technology Professional · ERP Developer",
      description: "Portfolio of Abdulaziz Ali Al-Oruwi, an accounting and technology professional and ERP developer based in Makkah, Saudi Arabia."
    },
    ar: {
      title: "عبدالعزيز علي العروي | المحاسبة والتقنية · تطوير أنظمة ERP",
      description: "الموقع المهني لعبدالعزيز علي العروي: المحاسبة والتقنية وتطوير أنظمة ERP، مكة المكرمة، المملكة العربية السعودية."
    }
  },

  /* Filter buttons. A project appears under each category listed on it. */
  filters: [
    { id: "all", label: { en: "All", ar: "الكل" } },
    { id: "erp", label: { en: "ERP", ar: "أنظمة ERP" } },
    { id: "operations", label: { en: "Operations", ar: "العمليات" } },
    { id: "inventory", label: { en: "Inventory", ar: "المخزون" } },
    { id: "quality", label: { en: "Quality", ar: "الجودة" } }
  ],

  /* `link` is a key of CONFIG.links. A project shows either `gallery` (screenshots;
     the first is the cover) or `image`. */
  projects: [
    {
      link: "rassafah",
      featured: true,
      gallery: [
        { src: "erp-finance.webp", caption: { en: "Finance dashboard", ar: "لوحة التحكم المالية" } },
        { src: "erp-reservations.webp", caption: { en: "Reservations dashboard", ar: "لوحة الحجوزات" } },
        { src: "erp-purchasing.webp", caption: { en: "Purchasing dashboard", ar: "لوحة المشتريات" } },
        { src: "erp-warehouse.webp", caption: { en: "Inventory and warehouses", ar: "المخزون والمستودعات" } },
        { src: "erp-apps.webp", caption: { en: "System modules", ar: "تطبيقات النظام" } }
      ],
      categories: ["erp", "inventory"],
      title: { en: "Rassafah ERP System", ar: "نظام الرصافة لإدارة الموارد (ERP)" },
      description: {
        en: "Integrated ERP system for managing hospitality operations, inventory, procurement, reservations, and financial processes.",
        ar: "نظام ERP متكامل لإدارة عمليات الضيافة والمخزون والمشتريات والحجوزات والعمليات المالية."
      },
      tags: {
        en: ["Hospitality", "Inventory", "Procurement", "Reservations", "Finance"],
        ar: ["الضيافة", "المخزون", "المشتريات", "الحجوزات", "المالية"]
      }
    },
    {
      link: "maintenance",
      gallery: [
        { src: "maintenance-tickets.webp", caption: { en: "Maintenance requests", ar: "بلاغات الصيانة" } },
        { src: "maintenance-dashboard.webp", caption: { en: "Manager dashboard", ar: "لوحة مدير الصيانة" } },
        { src: "maintenance-store.webp", caption: { en: "Maintenance warehouse", ar: "مستودع الصيانة" } }
      ],
      categories: ["operations"],
      title: { en: "Operations & Maintenance Management System", ar: "نظام إدارة العمليات والصيانة" },
      description: {
        en: "Web-based system designed to organize operational requests, maintenance activities, and workflow tracking.",
        ar: "نظام ويب لتنظيم الطلبات التشغيلية وأعمال الصيانة ومتابعة سير العمل."
      },
      tags: { en: ["Maintenance", "Workflow"], ar: ["الصيانة", "سير العمل"] }
    },
    {
      link: "warehouse",
      image: "project-warehouse.svg",
      categories: ["inventory", "operations"],
      title: { en: "Warehouse Management System", ar: "نظام إدارة المستودعات" },
      description: {
        en: "A system focused on organizing warehouse stock and material movements.",
        ar: "نظام يُعنى بتنظيم مخزون المستودعات وحركة المواد."
      },
      tags: { en: ["Warehouse", "Stock"], ar: ["المستودعات", "المخزون"] }
    },
    {
      link: "housekeeping",
      image: "project-housekeeping.svg",
      categories: ["operations"],
      title: { en: "Housekeeping Management System", ar: "نظام إدارة الإشراف الداخلي" },
      description: {
        en: "A system focused on organizing housekeeping tasks and their follow-up.",
        ar: "نظام يُعنى بتنظيم مهام الإشراف الداخلي ومتابعتها."
      },
      tags: { en: ["Hospitality", "Tasks"], ar: ["الضيافة", "المهام"] }
    },
    {
      link: "quality",
      image: "project-quality.svg",
      categories: ["quality"],
      title: { en: "Quality Management System", ar: "نظام إدارة الجودة" },
      description: {
        en: "A system focused on organizing quality checks and follow-up actions.",
        ar: "نظام يُعنى بتنظيم فحوصات الجودة والإجراءات اللاحقة لها."
      },
      tags: { en: ["Quality", "Follow-up"], ar: ["الجودة", "المتابعة"] }
    }
  ],

  /* Job history, shown first in the timeline. No dates were provided: to add them,
     put them in `period`, e.g. { en: "2022 – 2023", ar: "2022 – 2023" }. */
  employment: [
    {
      period: { en: "Career start", ar: "البداية المهنية" },
      title: { en: "Field Supervisor · Central Area", ar: "مشرف ميداني · المنطقة المركزية" },
      description: {
        en: "I began my career in field work and operational supervision, gaining experience in following up workflows, coordinating on site and supervising task execution.",
        ar: "بدأت مسيرتي المهنية باكتساب خبرة في الأعمال الميدانية والإشراف التشغيلي، واكتسبت خبرة في متابعة سير العمل والتنسيق الميداني والإشراف على تنفيذ المهام."
      },
      tags: {
        en: ["Field Supervision", "Coordination", "Task Follow-up"],
        ar: ["الإشراف الميداني", "التنسيق", "متابعة المهام"]
      }
    },
    {
      period: { en: "Training", ar: "تدريب" },
      title: { en: "Financial Administration · Holy Makkah Municipality", ar: "الإدارة المالية · أمانة العاصمة المقدسة" },
      description: {
        en: "Training that strengthened my knowledge of financial and administrative procedures and of how institutions work.",
        ar: "تجربة تدريب ساهمت في تعزيز معرفتي بالإجراءات المالية والإدارية وطبيعة العمل المؤسسي."
      },
      tags: {
        en: ["Financial Procedures", "Administrative Procedures"],
        ar: ["الإجراءات المالية", "الإجراءات الإدارية"]
      }
    },
    {
      period: { en: "Operations", ar: "التشغيل" },
      title: { en: "Operational & Supervisory Work · Al-Aklouk", ar: "أعمال تشغيلية وإشرافية · العكلوك" },
      description: {
        en: "Operational and supervisory experience gained through my work with Al-Aklouk.",
        ar: "خبرة في الأعمال التشغيلية والإشرافية اكتسبتها من خلال عملي مع العكلوك."
      },
      tags: { en: ["Operations", "Supervision"], ar: ["التشغيل", "الإشراف"] }
    }
  ],

  experience: [
    {
      period: { en: "Finance & Supply", ar: "المالية والإمداد" },
      title: { en: "Warehouses, Procurement & Financial Operations", ar: "المستودعات والمشتريات والعمليات المالية" },
      description: {
        en: "Experience in warehouse and inventory management, procurement, invoice review, cost tracking and financial operations.",
        ar: "خبرة في إدارة المستودعات والمخزون والمشتريات، ومراجعة الفواتير، ومتابعة التكاليف والعمليات المالية."
      },
      tags: {
        en: ["Warehouses", "Inventory", "Procurement", "Invoice Review", "Cost Tracking", "Reconciliation"],
        ar: ["المستودعات", "المخزون", "المشتريات", "مراجعة الفواتير", "متابعة التكاليف", "التسويات"]
      }
    },
    {
      period: { en: "Technology", ar: "التقنية" },
      title: { en: "Software Development & Digital Systems", ar: "تطوير البرمجيات والأنظمة الرقمية" },
      description: {
        en: "Designing and developing solutions for managing operations, inventory, procurement, costs and reservations.",
        ar: "تصميم وتطوير حلول تقنية لإدارة العمليات والمخزون والمشتريات والتكاليف والحجوزات."
      },
      tags: {
        en: ["Web Applications", "ERP Systems", "Databases", "APIs"],
        ar: ["تطبيقات الويب", "أنظمة ERP", "قواعد البيانات", "APIs"]
      }
    }
  ]
};

/* Interface strings that change with state */
const UI = {
  en: {
    switchTo: "العربية", switchLang: "ar",
    toLight: "Switch to light mode", toDark: "Switch to dark mode",
    shown: (n) => `Showing ${n} project${n === 1 ? "" : "s"}`
  },
  ar: {
    switchTo: "English", switchLang: "en",
    toLight: "التبديل إلى الوضع الفاتح", toDark: "التبديل إلى الوضع الداكن",
    shown: (n) => `عدد المشاريع المعروضة: ${n}`
  }
};

const root = document.documentElement;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const currentLang = () => (root.lang === "ar" ? "ar" : "en");

/* ---------- Helpers ---------- */

function save(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: keep for this visit only */ }
}

/* Creates an element. `text` may be a string or a bilingual { en, ar } pair. */
function el(tag, { className, text, attrs = {} } = {}, children = []) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === "string") node.textContent = text;
  else if (text) {
    node.dataset.en = text.en;
    node.dataset.ar = text.ar;
    node.textContent = text[currentLang()];
  }
  Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, value));
  node.append(...children);
  return node;
}

function icon(name) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  const use = document.createElementNS(NS, "use");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", `#i-${name}`);
  svg.append(use);
  return svg;
}

function tagList(tags) {
  return el("ul", { className: "tags" },
    tags.en.map((en, i) => el("li", { className: "tag", text: { en, ar: tags.ar[i] ?? en } })));
}

/* ---------- Rendering ---------- */

function screenshot(src) {
  return el("img", { attrs: { src, alt: "", width: 1708, height: 1068, loading: "lazy", decoding: "async" } });
}

/* A button that opens the viewer at screenshot number `index` */
function shotButton(className, index, label, children) {
  return el("button", { className, attrs: { type: "button", "data-open": index, "aria-label": label.en, "data-ar-label": label.ar } }, children);
}

function projectCard(project, index) {
  const url = CONFIG.links[project.link];
  const action = url
    ? el("a", { className: "btn btn--primary btn--sm", attrs: { href: url, target: "_blank", rel: "noopener noreferrer" } },
        [el("span", { text: { en: "Live Demo", ar: "عرض مباشر" } }), icon("external")])
    : el("span", { className: "btn btn--disabled btn--sm", text: { en: "Link coming soon", ar: "الرابط قريبًا" } });

  const shots = project.gallery ?? [];
  const label = { en: `View screenshots of ${project.title.en}`, ar: `عرض لقطات ${project.title.ar}` };
  const media = shots.length
    ? shotButton("project__media project__media--shot", 0, label, [
        screenshot(shots[0].src),
        el("span", { className: "badge", text: { en: "Sample data", ar: "بيانات تجريبية" } })
      ])
    : el("div", { className: "project__media" }, [
        el("img", { attrs: { src: project.image, alt: "", width: 640, height: 360, loading: "lazy", decoding: "async" } })
      ]);
  if (!url) media.append(el("span", { className: "badge", text: { en: "Details coming soon", ar: "التفاصيل قريبًا" } }));
  const thumbs = shots.length
    ? [el("ul", { className: "thumbs" }, shots.map((s, i) => el("li", {}, [shotButton("thumb", i, s.caption, [screenshot(s.src)])])))]
    : [];

  return el("li", {
    className: `card project${project.featured ? " project--featured" : ""}`,
    attrs: { "data-index": index, "data-categories": project.categories.join(" "), "data-reveal": "" }
  }, [
    media,
    el("div", { className: "project__body" }, [
      el("h3", { text: project.title }),
      el("p", { text: project.description }),
      tagList(project.tags),
      ...thumbs,
      el("div", { className: "project__actions" }, [action])
    ])
  ]);
}

function timelineItem(entry) {
  return el("li", { className: "timeline__item", attrs: { "data-reveal": "" } }, [
    el("div", { className: "card" }, [
      el("p", { className: "timeline__period", text: entry.period }),
      el("h3", { text: entry.title }),
      el("p", { text: entry.description }),
      tagList(entry.tags)
    ])
  ]);
}

function renderContent() {
  $("#projectGrid").append(...CONFIG.projects.map(projectCard));
  $("#timeline").append(...[...CONFIG.employment, ...CONFIG.experience].map(timelineItem));
  $("#filters").append(...CONFIG.filters.map(({ id, label }) =>
    el("button", { className: "filter", text: label, attrs: { type: "button", "data-filter": id, "aria-pressed": id === "all" } })));
}

function applyConfig() {
  $$("[data-link]").forEach((a) => { a.href = CONFIG.links[a.dataset.link]; });

  const { email, phone } = CONFIG.contact;
  if (email) {
    $("#emailItem").hidden = false;
    $("#emailLink").href = `mailto:${email}`;
    $("#emailText").textContent = email;
  }
  if (phone) {
    $("#phoneItem").hidden = false;
    $("#phoneLink").href = `tel:${phone.replace(/\s+/g, "")}`;
    $("#phoneText").textContent = phone;
  }
  if (CONFIG.photo) {
    $("#avatar").replaceChildren(el("img", { attrs: { src: CONFIG.photo, alt: "", width: 112, height: 112 } }));
  }
  $("#year").textContent = new Date().getFullYear();
}

/* Structured data for search engines, built from CONFIG so URLs stay in one place */
function addStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Abdulaziz Ali Al-Oruwi",
    alternateName: "عبدالعزيز علي العروي",
    jobTitle: "Accounting & Technology Professional | ERP Developer",
    address: { "@type": "PostalAddress", addressLocality: "Makkah", addressCountry: "SA" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Umm Al-Qura University" },
    sameAs: [CONFIG.links.linkedin, CONFIG.links.github]
  };
  document.head.append(el("script", { text: JSON.stringify(data), attrs: { type: "application/ld+json" } }));
}

/* ---------- Language and theme ---------- */

function applyLanguage(lang) {
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";

  $$("[data-ar]").forEach((node) => {
    node.dataset.en ??= node.textContent;      // remember the English written in the HTML
    node.textContent = node.dataset[lang];
  });
  $$("[data-ar-label]").forEach((node) => {
    node.dataset.enLabel ??= node.getAttribute("aria-label");
    node.setAttribute("aria-label", lang === "ar" ? node.dataset.arLabel : node.dataset.enLabel);
  });
  $$("[data-cv]").forEach((a) => { a.href = CONFIG.cv[lang]; });

  $("#filterStatus").textContent = "";          // drop the other language's last message
  document.title = CONFIG.seo[lang].title;
  $('meta[name="description"]').content = CONFIG.seo[lang].description;

  const button = $("#langToggle");
  button.textContent = UI[lang].switchTo;
  button.lang = UI[lang].switchLang;
  updateThemeButton();
}

function updateThemeButton() {
  const ui = UI[currentLang()];
  $("#themeToggle").setAttribute("aria-label", root.dataset.theme === "dark" ? ui.toLight : ui.toDark);
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  $('meta[name="theme-color"]').content = theme === "dark" ? "#0a1224" : "#f6f8fc";
  updateThemeButton();
}

function initPreferences() {
  applyLanguage(currentLang());
  applyTheme(root.dataset.theme);

  $("#langToggle").addEventListener("click", () => {
    const next = currentLang() === "ar" ? "en" : "ar";
    applyLanguage(next);
    save("lang", next);
    // Drop ?lang= so a reload keeps the visitor's latest choice
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      history.replaceState(null, "", url);
    }
  });

  $("#themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    save("theme", next);
  });
}

/* ---------- Navigation ---------- */

function initMenu() {
  const button = $("#menuToggle");
  const header = $("#header");
  const isOpen = () => button.getAttribute("aria-expanded") === "true";

  const setOpen = (open) => {
    button.setAttribute("aria-expanded", open);
    document.body.classList.toggle("menu-open", open);
  };

  button.addEventListener("click", () => setOpen(!isOpen()));
  $("#nav").addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  $(".brand").addEventListener("click", () => setOpen(false));
  document.addEventListener("click", (e) => { if (isOpen() && !header.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });
  // Must match the desktop navigation breakpoint in style.css
  matchMedia("(min-width: 72rem)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

/* Highlights the current section, styles the header and shows "back to top" */
function initScrollEffects() {
  const header = $("#header");
  const toTop = $("#toTop");
  const links = $$(".nav__link");
  const sections = links.map((link) => $(link.getAttribute("href")));
  let queued = false;

  const update = () => {
    queued = false;
    const atBottom = innerHeight + scrollY >= root.scrollHeight - 4;
    let active = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= innerHeight * 0.35) active = i;
    });
    if (atBottom) active = sections.length - 1;

    links.forEach((link, i) => {
      if (i === active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    header.classList.toggle("is-scrolled", scrollY > 10);
    toTop.classList.toggle("is-visible", scrollY > 500);
  };

  const queueUpdate = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener("scroll", queueUpdate, { passive: true });
  addEventListener("resize", queueUpdate);
  toTop.addEventListener("click", () => {
    scrollTo({ top: 0 });                       // smoothness comes from CSS
    $(".brand").focus({ preventScroll: true });
  });
  update();
}

/* ---------- Project filtering ---------- */

function initFilters() {
  const buttons = $$(".filter");
  const cards = $$(".project");

  $("#filters").addEventListener("click", (e) => {
    const button = e.target.closest(".filter");
    if (!button) return;
    const { filter } = button.dataset;
    let count = 0;

    buttons.forEach((b) => b.setAttribute("aria-pressed", b === button));
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.categories.split(" ").includes(filter);
      card.hidden = !show;
      if (show) {
        count += 1;
        card.classList.add("is-visible");
      }
    });
    $("#filterStatus").textContent = UI[currentLang()].shown(count);
  });
}

/* ---------- Screenshot viewer ---------- */

function initGallery() {
  const box = $("#lightbox");
  const stage = $("#lightboxStage");
  const image = $("#lightboxImg");
  let shots = [];
  let index = 0;

  const show = (next) => {
    index = (next + shots.length) % shots.length;
    const { src, caption } = shots[index];
    stage.classList.remove("is-zoomed");
    stage.scrollTo(0, 0);
    image.src = src;
    image.alt = caption[currentLang()];
    $("#lightboxCaption").textContent = caption[currentLang()];
    $("#lightboxCount").textContent = `${index + 1} / ${shots.length}`;
  };
  /* "Forward" is to the right in English and to the left in Arabic */
  const step = (towardsRight) => show(index + (towardsRight === (root.dir !== "rtl") ? 1 : -1));

  $("#projectGrid").addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open]");
    if (!trigger) return;
    const project = CONFIG.projects[trigger.closest(".project").dataset.index];
    shots = project.gallery;
    $("#lightboxTitle").textContent = project.title[currentLang()];
    show(Number(trigger.dataset.open));
    box.showModal();
    document.body.classList.add("modal-open");
  });

  box.addEventListener("close", () => document.body.classList.remove("modal-open"));
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });   // backdrop
  $("#lightboxClose").addEventListener("click", () => box.close());
  $("#lightboxPrev").addEventListener("click", () => show(index - 1));
  $("#lightboxNext").addEventListener("click", () => show(index + 1));
  image.addEventListener("click", () => stage.classList.toggle("is-zoomed"));
  box.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (stage.classList.contains("is-zoomed")) return;
    e.preventDefault();
    step(e.key === "ArrowRight");
  });

  let startX = null;
  stage.addEventListener("touchstart", (e) => { startX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (startX === null || stage.classList.contains("is-zoomed")) return;
    const moved = e.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > 50) step(moved < 0);    // swiping left pulls in the screen on the right
  }, { passive: true });
}

/* ---------- Scroll animations ---------- */

function initReveal() {
  const items = $$("[data-reveal]");
  if (!("IntersectionObserver" in window)) return;
  root.classList.add("js-reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  items.forEach((item) => observer.observe(item));
}

/* ---------- Start ---------- */

renderContent();
applyConfig();
initPreferences();
initMenu();
initFilters();
initGallery();
initScrollEffects();
initReveal();
addStructuredData();
