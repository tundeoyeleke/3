// Theme toggle with persistence
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const icon = document.getElementById("icon");
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  function setTheme(isDark) {
    if (isDark) {
      root.setAttribute("data-theme", "dark");
      toggle.setAttribute("aria-pressed", "true");
      icon.innerHTML =
        '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="currentColor"></path>'; // moon-ish
    } else {
      root.removeAttribute("data-theme");
      toggle.setAttribute("aria-pressed", "false");
      icon.innerHTML =
        '<path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M7 12a5 5 0 1010 0 5 5 0 00-10 0z" fill="currentColor"></path>'; // sun-ish
    }
  }

  // Initialize theme
  const stored = localStorage.getItem("theme");
  if (stored === null) {
    setTheme(prefersDark);
  } else {
    setTheme(stored === "dark");
  }

  // Toggle handler
  function toggleTheme() {
    const isDark = root.getAttribute("data-theme") === "dark";
    setTheme(!isDark);
    localStorage.setItem("theme", !isDark ? "dark" : "light");
  }
  toggle.addEventListener("click", toggleTheme);
  toggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleTheme();
    }
  });
})();

// Add fade-in animation flags when in view using IntersectionObserver
(function () {
  const cards = document.querySelectorAll(".card");
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.setAttribute("data-animate", "true");
          obs.unobserve(el);
        }
      });
    },
    { threshold: 0.12 }
  );

  cards.forEach((c) => io.observe(c));
})();

// Optional: basic click handler for 'Add to cart'
document.querySelectorAll(".buy").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    const title = card.querySelector(".title").textContent;
    btn.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-6px)" },
        { transform: "translateY(0)" },
      ],
      { duration: 300, easing: "ease-out" }
    );
    // lightweight feedback
    const old = btn.textContent;
    btn.textContent = "Added ✓";
    setTimeout(() => (btn.textContent = old), 1200);
  });
});
