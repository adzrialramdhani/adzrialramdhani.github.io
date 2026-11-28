document.addEventListener("DOMContentLoaded", () => {
  // Tahun footer otomatis.
  document.getElementById("year").textContent = new Date().getFullYear();

  // Tutup menu navigasi mobile setelah tautan dipilih.
  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navLinks");
      if (menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Form kontak membuat draft email di aplikasi email pengguna.
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Ganti alamat ini dengan alamat email aktif Anda.
    const destination = "emailanda@example.com";
    const subject = encodeURIComponent(`Pesan portofolio dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
    window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
  });

  // Toggle dark/light theme and remember the visitor's preference.
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("adzrial-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  const updateThemeButton = () => {
    const isLight = root.getAttribute("data-theme") === "light";
    themeToggle.innerHTML = `<i class="bi ${isLight ? "bi-moon-fill" : "bi-sun-fill"}"></i><span class="d-lg-none ms-2">Ganti tema</span>`;
    themeToggle.setAttribute("aria-label", isLight ? "Aktifkan dark mode" : "Aktifkan light mode");
    themeToggle.title = isLight ? "Aktifkan dark mode" : "Aktifkan light mode";
  };

  updateThemeButton();
  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("adzrial-portfolio-theme", nextTheme);
    updateThemeButton();
  });

});
