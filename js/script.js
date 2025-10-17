// 🌟 SLIDER WITH AUTO-SCROLL
document.addEventListener("DOMContentLoaded", () => {
  const sliderTrack = document.querySelector(".slider-track");
  const slides = document.querySelectorAll(".slide");
  const prevButton = document.querySelector(".slider-nav.prev");
  const nextButton = document.querySelector(".slider-nav.next");
  const dotsContainer = document.querySelector(".slider-dots");

  if (!sliderTrack || !slides.length) return;

  let currentSlide = 0;
  const totalSlides = slides.length;
  let autoScrollInterval;
  const AUTO_SCROLL_DELAY = 5000; // 5s

  // Create navigation dots
  slides.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.className = "dot" + (index === 0 ? " active" : "");
    dot.addEventListener("click", () => {
      goToSlide(index);
      resetAutoScroll();
    });
    dotsContainer.appendChild(dot);
  });

  function triggerFadeUp(slideIdx) {
    slides.forEach((slide, idx) => {
      const content = slide.querySelector(".slide-content");
      if (!content) return;
      content.classList.remove("fade-up");
      if (idx === slideIdx) {
        void content.offsetWidth; // restart animation
        content.classList.add("fade-up");
      }
    });
  }

  function updateSlider() {
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll(".dot").forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
    triggerFadeUp(currentSlide);
  }

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;
    updateSlider();
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  }

  function startAutoScroll() {
    clearInterval(autoScrollInterval);
    autoScrollInterval = setInterval(nextSlide, AUTO_SCROLL_DELAY);
  }

  function resetAutoScroll() {
    startAutoScroll();
  }

  prevButton?.addEventListener("click", () => {
    prevSlide();
    resetAutoScroll();
  });

  nextButton?.addEventListener("click", () => {
    nextSlide();
    resetAutoScroll();
  });

  updateSlider();
  startAutoScroll();
});


// 🌈 NAVBAR LINK ANIMATION ON LOAD
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar-links a");
  navLinks.forEach(link => link.classList.add("underline-grow"));
  setTimeout(() => {
    navLinks.forEach(link => link.classList.remove("underline-grow"));
  }, 800);
});


// 🌙 PERSISTENT DARK MODE
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.querySelector(".theme-toggle");
  if (!themeToggle) return;

  // Apply saved theme on load
  const isDark = localStorage.getItem("darkMode") === "true";
  document.body.classList.toggle("dark", isDark);
  themeToggle.classList.toggle("sun-active", isDark);

  // Update icon visibility
  const updateIcons = () => {
    const moon = themeToggle.querySelector(".fa-moon");
    const sun = themeToggle.querySelector(".fa-sun");
    if (moon && sun) {
      moon.style.display = isDark ? "none" : "inline-block";
      sun.style.display = isDark ? "inline-block" : "none";
    }
  };
  updateIcons();

  // Toggle theme on click
  themeToggle.addEventListener("click", () => {
    const nowDark = document.body.classList.toggle("dark");
    themeToggle.classList.toggle("sun-active", nowDark);
    localStorage.setItem("darkMode", nowDark);
    updateIcons();
  });
});


// 👤 USER DROPDOWN MENU
document.addEventListener("DOMContentLoaded", () => {
  const userBtn = document.getElementById("userMenuBtn");
  const userDropdown = document.getElementById("userDropdown");

  if (!userBtn || !userDropdown) return;

  userBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    userDropdown.style.display = userDropdown.style.display === "block" ? "none" : "block";
  });

  document.addEventListener("click", () => {
    if (userDropdown.style.display === "block") {
      userDropdown.style.display = "none";
    }
  });

  userDropdown.addEventListener("click", (e) => e.stopPropagation());
});


// 📜 NAVBAR SCROLL EFFECT
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (!nav) return;
  nav.classList.toggle("navbar-scrolled", window.scrollY > 10);
});
