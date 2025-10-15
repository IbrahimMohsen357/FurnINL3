// Smooth slider for clients section
(function() {
  const slider = document.getElementById('clientsSlider');
  const leftBtn = document.getElementById('clientsArrowLeft');
  const rightBtn = document.getElementById('clientsArrowRight');
  if (!slider || !leftBtn || !rightBtn) return;

  function getCardWidth() {
    const card = slider.querySelector('.client-main-card');
    return card ? card.offsetWidth + parseInt(getComputedStyle(slider).gap || 0) : 0;
  }

  function scrollToCard(index) {
    const cardWidth = getCardWidth();
    const target = index * cardWidth;
    animateScroll(slider, target, 400);
  }

  // Smooth scroll animation
  function animateScroll(element, to, duration) {
    const start = element.scrollLeft;
    const change = to - start;
    const startTime = performance.now();
    function animate(time) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      element.scrollLeft = start + change * easeInOutQuad(progress);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }
    requestAnimationFrame(animate);
  }
  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  // Track current card index
  let currentIndex = 0;
  function getMaxIndex() {
    const cardWidth = getCardWidth();
    const totalCards = slider.querySelectorAll('.client-main-card').length;
    const visible = window.innerWidth < 900 ? 1 : 2;
    return Math.max(0, totalCards - visible);
  }
  function updateIndex(dir) {
    const max = getMaxIndex();
    currentIndex += dir;
    if (currentIndex < 0) currentIndex = 0;
    if (currentIndex > max) currentIndex = max;
    scrollToCard(currentIndex);
  }
  leftBtn.addEventListener('click', function() {
    updateIndex(-1);
  });
  rightBtn.addEventListener('click', function() {
    updateIndex(1);
  });

  // Snap to nearest card after manual scroll
  let isScrolling;
  slider.addEventListener('scroll', function() {
    window.clearTimeout(isScrolling);
    isScrolling = setTimeout(() => {
      const cardWidth = getCardWidth();
      const idx = Math.round(slider.scrollLeft / cardWidth);
      currentIndex = idx;
      scrollToCard(currentIndex);
    }, 120);
  });

  // Re-snap and recalc on resize
  window.addEventListener('resize', () => {
    scrollToCard(currentIndex);
  });

  // Touch swipe support
  let startX = 0;
  let scrollStart = 0;
  slider.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    scrollStart = slider.scrollLeft;
  });
  slider.addEventListener('touchmove', function(e) {
    const dx = startX - e.touches[0].clientX;
    slider.scrollLeft = scrollStart + dx;
  });
  slider.addEventListener('touchend', function() {
    const cardWidth = getCardWidth();
    const idx = Math.round(slider.scrollLeft / cardWidth);
    currentIndex = idx;
    scrollToCard(currentIndex);
  });
})(); 