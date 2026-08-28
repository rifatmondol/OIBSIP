(() => {
  const menu = document.getElementById("menu");
  const navLinks = document.getElementById("navLinks");
  const overlay = document.getElementById("menuOverlay");
  const links = document.querySelectorAll("#navLinks a");

  if (!menu || !navLinks || !overlay) return;

  // Single function to set active state
  const toggleMenu = (isOpen) => {
    const active = isOpen ?? !navLinks.classList.contains("open");

    navLinks.classList.toggle("open", active);
    overlay.classList.toggle("open", active);
    menu.classList.toggle("active", active);
    document.body.classList.toggle("menu-open", active);

    menu.setAttribute("aria-expanded", active);
    overlay.setAttribute("aria-hidden", !active);
  };

  // Initial Accessibility Attributes
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-controls", "navLinks");

  // Event Listeners
  menu.addEventListener("click", () => toggleMenu());
  overlay.addEventListener("click", () => toggleMenu(false));

  links.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 850) toggleMenu(false);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      toggleMenu(false);
      menu.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) toggleMenu(false);
  });
})();
