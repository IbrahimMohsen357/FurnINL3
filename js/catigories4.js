document.querySelectorAll('.heart-icon').forEach(heart => {
      heart.addEventListener('click', function() {
        const icon = this.querySelector('i');
        icon.classList.toggle('far');
        icon.classList.toggle('fas');
      });
    });

    document.querySelectorAll('.expand-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        icon.classList.toggle('fa-chevron-up');
        icon.classList.toggle('fa-chevron-down');
      });
    });

    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', function() {
         const originalHTML = this.innerHTML;
         const originalBG = this.style.background;
        this.innerHTML = '<i class="fas fa-check"></i> ADDED';
        this.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        setTimeout(() => {
          this.innerHTML = originalHTML;
          this.style.background = originalBG;
        }, 2000);
      });
    });

    function scrollChairs(direction) {
      const carousel = document.getElementById('chairCarousel');
      const card = carousel.querySelector('.product-card');
      const cardWidth = card.offsetWidth + 20; // Include margin or gap
      carousel.scrollBy({
        left: direction * cardWidth,
        behavior: 'smooth'
      });
    }
    function scrollSofas(direction) {
            const carousel = document.getElementById('sofaCarousel');
            const card = carousel.querySelector('.product-card');
            const cardWidth = card.offsetWidth + 20; // Include margin or gap
            carousel.scrollBy({
                left: direction * cardWidth,
                behavior: 'smooth'
            });
        }
        function scrollTables(direction) {
            const carousel = document.getElementById('tableCarousel');
            const card = carousel.querySelector('.product-card');
            const cardWidth = card.offsetWidth + 20; // Include margin or gap
            carousel.scrollBy({
                left: direction * cardWidth,
                behavior: 'smooth'
            });
        }
        