(function () {
  const root = document.documentElement;
  const btn = document.getElementById("themeBtn");
  const year = document.getElementById("year");
  const resumeLink = document.getElementById("resumeLink");

  if (year) year.textContent = new Date().getFullYear();

  // Resume placeholder behavior
  if (resumeLink) {
    resumeLink.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Add your resume later by uploading a PDF to /assets and updating the link in index.html.");
    });
  }

  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  } else {
    // default: dark
    root.setAttribute("data-theme", "dark");
  }

  function toggleTheme() {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  }

  if (btn) btn.addEventListener("click", toggleTheme);
})();
