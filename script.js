(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (sunIcon && moonIcon) {
      const isDark = theme === "dark";
      sunIcon.style.display = isDark ? "block" : "none";
      moonIcon.style.display = isDark ? "none" : "block";
    }
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("primary-nav");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Works filter tabs
  const workTabs = document.querySelectorAll("[data-work-filter]");
  const workCards = document.querySelectorAll("[data-work-category]");

  workTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      workTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const filter = tab.getAttribute("data-work-filter");
      workCards.forEach((card) => {
        const category = card.getAttribute("data-work-category");
        card.hidden = !(filter === "all" || category === filter);
      });
    });
  });

  // Experience filter tabs
  const expTabs = document.querySelectorAll("[data-exp-filter]");
  const timelineItems = document.querySelectorAll("[data-exp-category]");

  expTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      expTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const filter = tab.getAttribute("data-exp-filter");
      timelineItems.forEach((item) => {
        const category = item.getAttribute("data-exp-category");
        item.hidden = !(filter === "all" || category === filter);
      });
    });
  });

  // Interactive skill spotlight
  const skillPills = document.querySelectorAll(".skill-pill[data-note]");
  const spotlightText = document.getElementById("skill-spotlight-text");

  skillPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      skillPills.forEach((p) => p.classList.remove("active-skill"));
      pill.classList.add("active-skill");
      if (spotlightText) {
        spotlightText.textContent = pill.getAttribute("data-note") || "";
      }
    });
  });

  // Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyToast = document.getElementById("copy-toast");

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "everwyn7@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (copyToast) {
          copyToast.textContent = "Copied!";
          setTimeout(() => {
            copyToast.textContent = "";
          }, 2200);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Scroll-reveal animation
  const revealSections = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealSections.forEach((el) => observer.observe(el));
  } else {
    revealSections.forEach((el) => el.classList.add("is-visible"));
  }

  // Interactive Curious Iguana quotes
  const iguanaBtn = document.getElementById("iguana-trigger");
  const iguanaQuote = document.getElementById("iguana-quote");
  const iguanaLines = [
    '"Wait... who IS Olamide?!"',
    '"Oh! The engineer in the sharp suit who builds Lagos traffic apps & fixes telecom power!"',
    '"Word is his core values are honesty, integrity & collaboration."',
    '"Plus he\'s a fast learner, great listener, and easy to work with. 10/10 teammate!"',
    '"Okay I\'m convinced—scroll slightly down and say hello!"'
  ];
  let iguanaIdx = 0;

  if (iguanaBtn && iguanaQuote) {
    iguanaBtn.addEventListener("click", () => {
      iguanaIdx = (iguanaIdx + 1) % iguanaLines.length;
      iguanaQuote.textContent = iguanaLines[iguanaIdx];
      iguanaBtn.classList.remove("is-booped");
      void iguanaBtn.offsetWidth;
      iguanaBtn.classList.add("is-booped");
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
