(() => {
  // ================ Mobile Menu ==================
  const menuBtn = document.getElementById("menu");
  const closeBtn = document.getElementById("menuClose");
  const mobileMenu = document.getElementById("mobileMenu");
  const overlay = document.getElementById("menuOverlay");

  if (!menuBtn || !closeBtn || !mobileMenu || !overlay) return;

  const closeMenu = () => {
    mobileMenu.classList.remove("open");
    overlay.classList.remove("open");
  };

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("open");
    overlay.classList.add("open");
  });

  closeBtn.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);
  document
    .querySelectorAll("#navLinks a")
    .forEach((link) => link.addEventListener("click", closeMenu));
})();
