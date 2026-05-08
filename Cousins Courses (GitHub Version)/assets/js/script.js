document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const menu = document.getElementById("menu");
  const overlay = document.getElementById("menuOverlay");
  const searchInput = document.getElementById("searchInput");
  const coursesGrid = document.getElementById("coursesGrid");

  function openMenu() {
    menu?.classList.add("open");
    overlay?.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    menu?.classList.remove("open");
    overlay?.classList.remove("active");
    document.body.style.overflow = "";
  }

  menuBtn?.addEventListener("click", openMenu);
  closeBtn?.addEventListener("click", closeMenu);
  overlay?.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  if (searchInput && coursesGrid) {
    const cards = coursesGrid.querySelectorAll(".course-card");

    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      let visibleCount = 0;

      cards.forEach((card) => {
        const title = card.querySelector(".card-title")?.textContent.toLowerCase() || "";
        const match = title.includes(query);
        card.style.display = match ? "" : "none";
        if (match) {
          visibleCount++;
          if (query.length > 0) {
            card.classList.add("show");
          }
        }
      });

      let noResults = coursesGrid.querySelector(".no-results");
      if (visibleCount === 0 && query.length > 0) {
        if (!noResults) {
          noResults = document.createElement("div");
          noResults.className = "no-results";
          noResults.innerHTML = '<div class="icon">🔍</div><p>Nenhum curso encontrado</p>';
          coursesGrid.appendChild(noResults);
        }
      } else if (noResults) {
        noResults.remove();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchInput?.focus();
      }
    });
  }

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedCards = document.querySelectorAll(".course-card, .module-card, .tool-card");
  animatedCards.forEach((card, index) => {
    card.style.transitionDelay = `${(index % 6) * 0.05}s`;
    observer.observe(card);
  });

  const activeLink = document.querySelector(`.menu-nav a[href="${window.location.pathname.split("/").pop()}"]`);
  activeLink?.classList.add("active");
});
