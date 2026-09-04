document.addEventListener("DOMContentLoaded", () => {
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

  // ================ Temperature Converter ==================
  const form = document.getElementById("tempForm");
  const input = document.getElementById("tempInput");
  const unit = document.getElementById("unitSelect");
  const error = document.getElementById("errorMessage");
  const results = document.getElementById("resultsGrid");

  const celsius = document.getElementById("resCelsius");
  const fahrenheit = document.getElementById("resFahrenheit");
  const kelvin = document.getElementById("resKelvin");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const value = parseFloat(input.value);

    if (isNaN(value)) {
      error.textContent = "Please enter a valid temperature.";
      error.style.display = "block";
      results.style.display = "none";
      return;
    }

    let c =
      unit.value === "C"
        ? value
        : unit.value === "F"
          ? ((value - 32) * 5) / 9
          : value - 273.15;

    if (c < -273.15) {
      error.textContent = "Temperature cannot be below absolute zero.";
      error.style.display = "block";
      results.style.display = "none";
      return;
    }

    celsius.textContent = `${c.toFixed(2)} °C`;
    fahrenheit.textContent = `${((c * 9) / 5 + 32).toFixed(2)} °F`;
    kelvin.textContent = `${(c + 273.15).toFixed(2)} K`;

    error.style.display = "none";
    results.style.display = "grid";
  });
});
