// Simple Slider Implementation with Auto-Scroll
document.addEventListener("DOMContentLoaded", function () {
  const sliderTrack = document.querySelector(".slider-track");
  const slides = document.querySelectorAll(".slide");
  const prevButton = document.querySelector(".slider-nav.prev");
  const nextButton = document.querySelector(".slider-nav.next");
  const dotsContainer = document.querySelector(".slider-dots");

  let currentSlide = 0;
  const totalSlides = slides.length;
  let autoScrollInterval = null;
  const AUTO_SCROLL_DELAY = 5000; // 5 seconds

  // Create dots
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
      if (content) {
        content.classList.remove("fade-up");
        // Only add to the active slide
        if (idx === slideIdx) {
          // Force reflow to restart animation
          void content.offsetWidth;
          content.classList.add("fade-up");
        }
      }
    });
  }

  function updateSlider() {
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    // Update dots
    document.querySelectorAll(".dot").forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
    // Trigger fade-up animation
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

  // Auto-scroll logic
  function startAutoScroll() {
    if (autoScrollInterval) clearInterval(autoScrollInterval);
    autoScrollInterval = setInterval(() => {
      nextSlide();
    }, AUTO_SCROLL_DELAY);
  }
  function resetAutoScroll() {
    startAutoScroll();
  }

  // Event listeners
  prevButton.addEventListener("click", () => {
    prevSlide();
    resetAutoScroll();
  });
  nextButton.addEventListener("click", () => {
    nextSlide();
    resetAutoScroll();
  });

  // Initialize
  updateSlider();
  startAutoScroll();
});

// Underline grow animation for navbar links on page load
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".navbar-links a");
  navLinks.forEach((link) => link.classList.add("underline-grow"));
  setTimeout(() => {
    navLinks.forEach((link) => link.classList.remove("underline-grow"));
  }, 800);
});

// Theme toggle
const themeToggle = document.querySelector(".theme-toggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  themeToggle.classList.toggle("sun-active");
});

document.addEventListener('DOMContentLoaded', function() {
  const userBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');

  userBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    const isOpen = userDropdown.style.display === 'block';
    userDropdown.style.display = isOpen ? 'none' : 'block';
  });

  document.addEventListener('click', function(e) {
    if (userDropdown.style.display === 'block') {
      userDropdown.style.display = 'none';
    }
  });

  userDropdown.addEventListener('click', function(e) {
    e.stopPropagation();
  });
});

window.addEventListener('scroll', function() {
  const nav = document.querySelector('nav');
  if (window.scrollY > 10) {
    nav.classList.add('navbar-scrolled');
  } else {
    nav.classList.remove('navbar-scrolled');
  }
});
