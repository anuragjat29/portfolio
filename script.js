/* ============================================================================
   ANURAG JAT — EDITORIAL PORTFOLIO SCRIPT
   Plain vanilla JavaScript (no frameworks, no build step).
   All editable links and project data live in PORTFOLIO_DATA below.
============================================================================ */

/**
 * CENTRALIZED EDITABLE DATA
 * Replace placeholder URLs here; matching elements in index.html update on load.
 */
const PORTFOLIO_DATA = {
  email: "anuragjaat1507@gmail.com",
  // EmailJS credentials (https://www.emailjs.com)
  emailjs: {
    publicKey: "UTf6VRq7vPOC4RuaC",
    serviceId: "service_uxx41ca",
    templateId: "template_4dz2z8m"
  },
  links: {
    resume: "assets/Anurag_Jat_Resume.pdf",
    github: "https://github.com/anuragjat29",
    linkedin: "https://linkedin.com/in/anurag-jat-835401382",
    leetcode: "https://leetcode.com/u/Anuragjat/",
    email: "mailto:anuragjaat1507@gmail.com",

    // Project URLs (order: 01 Prism, 02 DocuMind, 03 Click & Cart)
    prismLive: "https://prism-iw67.onrender.com/",
    prismGithub: "https://github.com/anuragjat29",
    documindLive: "https://documind--rag.streamlit.app/",
    documindGithub: "https://github.com/anuragjat29/DocuMind-Rag",
    clickcartLive: "https://github.com/anuragjat29/click-and-cart",
    clickcartGithub: "https://github.com/anuragjat29/click-and-cart",

    // Certification credential links
    awsBadge: "https://www.credly.com/badges/9b8b42e7-647a-4c09-8a44-3a29337e7706/public_url",
    ibmBadge: "https://www.credly.com/badges/1ee57110-c5a5-4312-8350-43308b28f74d/public_url"
  },
  projects: [
    {
      id: "prism",
      num: "01",
      title: "Prism: Multi-Agent Deep Research System",
      description: "Fault-tolerant multi-agent LLM pipeline that automates end-to-end deep web research.",
      tech: ["Python", "LangChain", "Flask", "Render"],
      bullets: [
        "7 coordinated agents: Router, Search, Ranking, Scraper, Summarizer, Writer, Critic",
        "Structured JSON contracts between agents for reliable communication",
        "Self-improving Critic loop with 0–10 scoring and up to 3 retry cycles"
      ],
      image: "assets/prism.png",
      liveKey: "prismLive",
      githubKey: "prismGithub"
    },
    {
      id: "documind",
      num: "02",
      title: "DocuMind: Multi-Document RAG Console",
      description: "Multi-document retrieval-augmented generation workspace with verifiable citations and diagnostics.",
      tech: ["Python", "Streamlit", "ChromaDB", "Mistral Embeddings", "Gemini"],
      bullets: [
        "Answers over uploaded PDF, TXT, and Markdown files with source citations (file and page)",
        "MMR retrieval with configurable chunking, Top-K, Fetch-K, and diversity",
        "Automatic LLM fallback to Gemini on rate limits, plus a Retriever Lab to inspect search results and latency"
      ],
      image: "assets/documind.png",
      liveKey: "documindLive",
      githubKey: "documindGithub"
    },
    {
      id: "clickcart",
      num: "03",
      title: "Click & Cart: E-Commerce Web Application",
      description: "Full-stack Django store with verified online payments and relational order management.",
      tech: ["Python", "Django", "Bootstrap", "SQLite", "Razorpay"],
      bullets: [
        "Django authentication, catalog, cart, and checkout",
        "Razorpay with server-side payment signature verification",
        "Order tracking with per-user access control"
      ],
      image: "assets/clickcart.png",
      liveKey: "clickcartLive",
      githubKey: "clickcartGithub"
    }
  ]
};

const PLACEHOLDER_PATTERN = /^(YOUR_|PRISM_|DOCUMIND_|CLICKCART_)/;

document.addEventListener("DOMContentLoaded", () => {
  hydrateProjects();
  applyConfiguredLinks();
  initNavbarScrollBorder();
  initThemeToggle();
  initMobileMenu();
  initActiveNavHighlight();
  initScrollReveal();
  initImageFallbacks();
  initCountUp();
  initCopyEmail();
  initContactForm();
});

/**
 * 1. Sync project rows from PORTFOLIO_DATA.projects so text and links can be
 * edited in one place while keeping semantic fallback markup in index.html.
 */
function hydrateProjects() {
  PORTFOLIO_DATA.projects.forEach((project) => {
    const row = document.querySelector(`[data-project-id="${project.id}"]`);
    if (!row) return;

    const numEl = row.querySelector(".project-num");
    const titleEl = row.querySelector(".project-title");
    const descEl = row.querySelector(".project-desc");
    const techEl = row.querySelector(".tech-chips");
    const bulletsEl = row.querySelector(".project-bullets");
    const imgEl = row.querySelector(".project-frame img");

    if (numEl) numEl.textContent = project.num;
    if (titleEl) titleEl.textContent = project.title;
    if (descEl) descEl.textContent = project.description;
    if (imgEl) imgEl.setAttribute("src", project.image);

    if (techEl) {
      techEl.innerHTML = project.tech.map((item) => `<li>${item}</li>`).join("");
    }
    if (bulletsEl) {
      bulletsEl.innerHTML = project.bullets.map((item) => `<li>${item}</li>`).join("");
    }
  });
}

/**
 * 2. Bind all `[data-link]` elements to URLs in PORTFOLIO_DATA.links.
 */
function applyConfiguredLinks() {
  document.querySelectorAll("[data-link]").forEach((anchor) => {
    const key = anchor.getAttribute("data-link");
    const url = PORTFOLIO_DATA.links[key];
    if (!url) return;

    anchor.setAttribute("href", url);

    if (PLACEHOLDER_PATTERN.test(url)) {
      anchor.addEventListener("click", (event) => {
        event.preventDefault();
        alert(`Placeholder link (${url}). Update PORTFOLIO_DATA.links.${key} in script.js.`);
      });
    }
  });
}

/**
 * 3. Add a subtle bottom hairline border to the sticky navbar after scrolling.
 */
function initNavbarScrollBorder() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const updateBorder = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  updateBorder();
  window.addEventListener("scroll", updateBorder, { passive: true });
}

/**
 * 4. Light / dark theme toggle (defaults to warm off-white light theme).
 * Saves the visitor's choice in localStorage.
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!toggleBtn) return;

  const syncTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#141413" : "#F4F2EA");
    }
  };

  const current =
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  syncTheme(current);

  toggleBtn.addEventListener("click", () => {
    const active = document.documentElement.getAttribute("data-theme");
    const next = active === "dark" ? "light" : "dark";
    syncTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (err) {
      // Ignore storage errors in private browsing modes
    }
  });
}

/**
 * 5. Accessible mobile navigation drawer.
 */
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!menuBtn || !mobileMenu) return;

  const closeMenu = () => {
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
    mobileMenu.hidden = true;
  };

  menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.setAttribute("aria-label", "Close navigation menu");
      mobileMenu.hidden = false;
    }
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      closeMenu();
      menuBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && !mobileMenu.hidden) {
      closeMenu();
    }
  });
}

/**
 * 6. Active section highlight in navbar via IntersectionObserver.
 */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeHash = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === activeHash);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * 7. Gentle fade-up on scroll via IntersectionObserver.
 */
function initScrollReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  nodes.forEach((el) => observer.observe(el));
}

/**
 * 8. Styled placeholder fallback when project screenshots are not yet added.
 */
function initImageFallbacks() {
  document.querySelectorAll("[data-project-media]").forEach((frame) => {
    const img = frame.querySelector("img");
    if (!img) return;

    const markMissing = () => frame.classList.add("is-missing");

    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    }

    img.addEventListener("error", markMissing);
    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) {
        frame.classList.remove("is-missing");
      }
    });
  });
}

/**
 * 9. Simple count-up animation for the DSA stats row.
 */
function initCountUp() {
  const dsaSection = document.getElementById("dsa");
  const counters = document.querySelectorAll("[data-count-to]");
  if (!dsaSection || !counters.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) return;

  const animate = (el) => {
    const target = Number(el.getAttribute("data-count-to"));
    if (Number.isNaN(target)) return;

    const duration = 850;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = String(target);
      }
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          counters.forEach(animate);
          obs.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(dsaSection);
}

/**
 * 10. Copy email button with Clipboard API and execCommand fallback.
 */
function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const label = document.getElementById("copy-email-label");
  if (!btn || !label) return;

  let timer = null;

  btn.addEventListener("click", async () => {
    const email = PORTFOLIO_DATA.email;
    let ok = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch (err) {
        ok = false;
      }
    }

    if (!ok) {
      const input = document.createElement("input");
      input.value = email;
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(input);
    }

    label.textContent = ok ? "Copied" : email;
    clearTimeout(timer);
    timer = setTimeout(() => {
      label.textContent = "Copy email";
    }, 2000);
  });
}

/**
 * 11. Contact form handler via EmailJS (with automatic mailto fallback until configured).
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("form-submit-btn");
  if (!form || !statusEl) return;

  const { publicKey, serviceId, templateId } = PORTFOLIO_DATA.emailjs || {};
  const isEmailJsConfigured =
    publicKey &&
    serviceId &&
    templateId &&
    !PLACEHOLDER_PATTERN.test(publicKey) &&
    !PLACEHOLDER_PATTERN.test(serviceId) &&
    !PLACEHOLDER_PATTERN.test(templateId);

  if (isEmailJsConfigured && window.emailjs) {
    window.emailjs.init({ publicKey });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = form.querySelector("#sender-name").value.trim();
    const email = form.querySelector("#sender-email").value.trim();
    const message = form.querySelector("#sender-message").value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill in your name, email, and message.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.textContent = "Please enter a valid email address.";
      return;
    }

    // Fallback to mailto draft if EmailJS keys are not set yet or SDK failed to load
    if (!isEmailJsConfigured || !window.emailjs) {
      const subject = encodeURIComponent(`Role / Project Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${subject}&body=${body}`;
      statusEl.textContent = "Opening your email client with a prefilled message...";
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }
    statusEl.textContent = "Sending your message...";

    try {
      await window.emailjs.send(serviceId, templateId, {
        title: `Portfolio Inquiry from ${name}`,
        time: new Date().toLocaleString(),
        name,
        email,
        message,
        from_name: name,
        from_email: email,
        reply_to: email,
        to_email: PORTFOLIO_DATA.email
      });

      form.reset();
      statusEl.textContent = "Message sent! Thank you for reaching out.";
    } catch (err) {
      statusEl.textContent = `Could not send via EmailJS. Please email ${PORTFOLIO_DATA.email}.`;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message \u2192";
      }
    }
  });
}
