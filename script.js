document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Fallback avatar if assets/profile.jpg is not uploaded yet
  const photo = document.getElementById("profile-photo");
  if (photo) {
    const showFallback = () => photo.parentElement.classList.add("show-fallback");
    photo.addEventListener("error", showFallback);
    if (photo.complete && photo.naturalWidth === 0) {
      showFallback();
    }
  }

  // 3. Light / Dark theme toggle (saved in localStorage)
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("theme");
  } catch (_) {}

  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  if (initialTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (_) {}
    });
  }

  // 4. Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 5. BibTeX accordion toggle
  const bibToggle = document.getElementById("bibtex-toggle");
  const bibBox = document.getElementById("bibtex-box");
  if (bibToggle && bibBox) {
    bibToggle.addEventListener("click", () => {
      const isHidden = bibBox.hasAttribute("hidden");
      if (isHidden) {
        bibBox.removeAttribute("hidden");
      } else {
        bibBox.setAttribute("hidden", "");
      }
      bibToggle.setAttribute("aria-expanded", String(isHidden));
    });
  }

  // 6. Clipboard helper (works on GitHub Pages HTTPS and local file://)
  const copyText = async (text, button, defaultLabel) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      button.textContent = "Copied!";
    } catch (_) {
      button.textContent = "Copy failed";
    }
    setTimeout(() => {
      button.textContent = defaultLabel;
    }, 1800);
  };

  const copyBibBtn = document.getElementById("copy-bibtex");
  const bibCode = document.getElementById("bibtex-code");
  if (copyBibBtn && bibCode) {
    copyBibBtn.addEventListener("click", () =>
      copyText(bibCode.textContent.trim(), copyBibBtn, "Copy")
    );
  }

  const copyEmailBtn = document.getElementById("copy-email");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () =>
      copyText(copyEmailBtn.dataset.email, copyEmailBtn, "Copy Email")
    );
  }
});
