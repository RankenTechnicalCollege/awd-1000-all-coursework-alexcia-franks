// ===== 1. Greeting based on the time of day =====
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
  greeting.textContent = "Good morning! I'm";
} else if (hour < 18) {
  greeting.textContent = "Good afternoon! I'm";
} else {
  greeting.textContent = "Good evening! I'm";
}

// ===== 2. Mobile menu button =====
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "Close" : "Menu";
});

// Close the menu after clicking a link (on phones)
const links = document.querySelectorAll(".nav-links a");
links.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
  });
});

// ===== 3. Resume tabs (Education / Skills / Experience) =====
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Remove "active" from every button and panel
    tabButtons.forEach(function (btn) {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });
    tabPanels.forEach(function (panel) {
      panel.classList.remove("active");
    });

    // Add "active" to the clicked button and its matching panel
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    const panelId = button.dataset.tab;
    document.getElementById(panelId).classList.add("active");

    if (panelId === "skills") {
      fillSkillBars();
    }
  });
});

// ===== 4. Animated skill bars =====
function fillSkillBars() {
  const bars = document.querySelectorAll(".skill-fill");
  bars.forEach(function (bar) {
    bar.style.width = bar.dataset.level + "%";
  });
}

// ===== 5. Download resume (opens the print window -> "Save as PDF") =====
const downloadButton = document.getElementById("download-resume");
downloadButton.addEventListener("click", function () {
  fillSkillBars();
  window.print();
});

// ===== 6. Filter portfolio projects by technology =====
const filterButtons = document.querySelectorAll(".filter-button");
const projects = document.querySelectorAll(".project");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    const filter = button.dataset.filter;

    projects.forEach(function (project) {
      const techList = project.dataset.tech;
      if (filter === "all" || techList.includes(filter)) {
        project.classList.remove("hidden");
      } else {
        project.classList.add("hidden");
      }
    });
  });
});

// ===== 7. Show / hide "Challenges & Solutions" =====
const detailButtons = document.querySelectorAll(".details-button");

detailButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const details = document.getElementById(button.dataset.target);
    details.classList.toggle("open");

    if (details.classList.contains("open")) {
      button.textContent = "Hide Challenges";
      button.setAttribute("aria-expanded", "true");
    } else {
      button.textContent = "Challenges & Solutions";
      button.setAttribute("aria-expanded", "false");
    }
  });
});

// ===== 9. Back-to-top button =====
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 10. Highlight the current section in the nav =====
const sections = document.querySelectorAll("main section");

window.addEventListener("scroll", function () {
  let current = "";
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  links.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ===== 11. Current year in the footer =====
document.getElementById("year").textContent = new Date().getFullYear();
