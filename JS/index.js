// Navigation Bar Scroll Behavior
const navbar = document.getElementById("navbar");
const modeBtn = document.getElementById("modeBtn");
const body = document.body;

// Scroll behavior for navbar
window.addEventListener("scroll", () => {
  if (window.scrollY >= 100) {
    navbar.classList.add("shrink");
  } else {
    navbar.classList.remove("shrink");
  }
});

// // Dark/Light mode toggle
// modeBtn.addEventListener("click", () => {
//   body.classList.toggle("dark-mode");

//   // Update icon based on mode
//   const icon = modeBtn.querySelector("i");
//   if (body.classList.contains("dark-mode")) {
//     icon.classList.remove("fa-moon");
//     icon.classList.add("fa-sun");
//   } else {
//     icon.classList.remove("fa-sun");
//     icon.classList.add("fa-moon");
//   }

//   // Save preference to localStorage
//   localStorage.setItem("darkMode", body.classList.contains("dark-mode"));
// });

// // Load saved theme preference
// document.addEventListener("DOMContentLoaded", () => {
//   const savedMode = localStorage.getItem("darkMode");
//   if (savedMode === "true") {
//     body.classList.add("dark-mode");
//     const icon = modeBtn.querySelector("i");
//     icon.classList.remove("fa-moon");
//     icon.classList.add("fa-sun");
//   }
// });

// Portfolio Filtering System
document.addEventListener("DOMContentLoaded", function () {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  // Filter functionality
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const filterValue = this.getAttribute("data-filter");

      // Remove active class from all buttons
      filterBtns.forEach((btn) => btn.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      // Filter portfolio items
      portfolioItems.forEach((item) => {
        const category = item.getAttribute("data-category");

        if (filterValue === "all" || category === filterValue) {
          item.style.display = "block";
          item.style.animation = "fadeIn 0.5s ease-in-out";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // Smooth scroll for portfolio section
  const portfolioLinks = document.querySelectorAll('a[href^="#portfolio"]');
  portfolioLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// Animation keyframes
const style = document.createElement("style");
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

// Skills animation on scroll
const skillBars = document.querySelectorAll(".skill-progress");
const timelineItems = document.querySelectorAll(".timeline-item");

// Intersection Observer for skill bars
const skillsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const skillBar = entry.target;
        const width = skillBar.getAttribute("data-width");
        skillBar.style.width = width + "%";
      }
    });
  },
  {
    threshold: 0.5,
  }
);

skillBars.forEach((bar) => {
  skillsObserver.observe(bar);
});

// Intersection Observer for timeline items
const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  {
    threshold: 0.3,
  }
);

timelineItems.forEach((item) => {
  item.style.opacity = "0";
  item.style.transform = "translateY(30px)";
  item.style.transition = "all 0.6s ease";
  timelineObserver.observe(item);
});



const DarkMoodBtn = document.getElementById("modeBtn")
DarkMoodBtn.addEventListener("click",()=>{
  body.classList.toggle("dark-mode")
})
