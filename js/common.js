// Common JavaScript functionality for all pages

// Initialize AOS (Animate On Scroll) library
document.addEventListener("DOMContentLoaded", function () {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1000, // Animation duration in ms
      once: true, // Only animate once per element
    });
  }
});

// Common utility functions
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll(".notification");
  existingNotifications.forEach((notification) => notification.remove());

  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas ${
        type === "success"
          ? "fa-check-circle"
          : type === "error"
          ? "fa-exclamation-circle"
          : "fa-info-circle"
      }"></i>
      <span>${message}</span>
    </div>
    <button class="notification-close" onclick="this.parentElement.remove()">
      <i class="fas fa-times"></i>
    </button>
  `;

  // Add notification styles only if they don't exist
  if (!document.getElementById("notification-styles")) {
    const style = document.createElement("style");
    style.id = "notification-styles";
    style.textContent = `
      .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 12px;
        padding: 16px 20px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 300px;
        animation: slideInRight 0.3s ease-out;
        border-left: 4px solid;
      }
      .notification-success { border-left-color: #27ae60; }
      .notification-error { border-left-color: #e74c3c; }
      .notification-info { border-left-color: #3498db; }
      .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1;
      }
      .notification-content i {
        font-size: 18px;
      }
      .notification-success .notification-content i { color: #27ae60; }
      .notification-error .notification-content i { color: #e74c3c; }
      .notification-info .notification-content i { color: #3498db; }
      .notification-close {
        background: none;
        border: none;
        cursor: pointer;
        color: #666;
        font-size: 14px;
        padding: 4px;
        border-radius: 4px;
        transition: all 0.2s ease;
      }
      .notification-close:hover {
        background: #f0f0f0;
        color: #333;
      }
      @keyframes slideInRight {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.animation = "slideInRight 0.3s ease-out reverse";
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Theme toggle functionality
function initializeThemeToggle() {
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      localStorage.setItem("darkMode", isDark);

      // Update toggle icon
      if (isDark) {
        themeToggle.classList.add("sun-active");
      } else {
        themeToggle.classList.remove("sun-active");
      }
    });

    // Load saved theme
    const savedTheme = localStorage.getItem("darkMode");
    if (savedTheme === "true") {
      document.body.classList.add("dark");
      themeToggle.classList.add("sun-active");
    }
  }
}

// Initialize common functionality
document.addEventListener("DOMContentLoaded", function () {
  initializeThemeToggle();
});
// Best Offers Section - Expand/Collapse Functionality

function toggleExpand(offerId) {
  const offerContent = document.getElementById(offerId);
  const parentCard = offerContent.closest('.offer-card');
  const expandBtn = parentCard.querySelector('.expand-btn');
  const categoryGrid = parentCard.querySelector('.category-grid');
  
  // Toggle expanded class on the CARD itself (this makes the whole card grow)
  parentCard.classList.toggle('expanded');
  
  // Rotate the button icon
  expandBtn.classList.toggle('rotated');
  
  // Toggle category grid if it exists
  if (categoryGrid) {
    categoryGrid.classList.toggle('expanded');
  }
}

// Category item click handler
function handleCategoryClick(categoryName, discount) {
  // Create a visual feedback
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px 40px;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    animation: fadeInOut 2s ease;
    font-size: 1.2rem;
    font-weight: 600;
  `;
  notification.textContent = `${categoryName} - ${discount}`;
  document.body.appendChild(notification);
  
  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInOut {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
      20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
  `;
  document.head.appendChild(style);
  
  // Remove notification after animation
  setTimeout(() => {
    notification.remove();
    style.remove();
  }, 2000);
  
  console.log(`Clicked on ${categoryName} with ${discount}`);
}

// Initialize category item click events
document.addEventListener('DOMContentLoaded', function() {
  const categoryItems = document.querySelectorAll('.category-item');
  
  categoryItems.forEach(item => {
    item.addEventListener('click', function() {
      const categoryName = this.querySelector('h6').textContent;
      const discount = this.querySelector('.discount-text').textContent;
      
      // Add click animation
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
      
      handleCategoryClick(categoryName, discount);
    });
  });
  
  // Add ripple effect to category items
  categoryItems.forEach(item => {
    item.addEventListener('mousedown', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      ripple.style.cssText = `
        position: absolute;
        width: 10px;
        height: 10px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        animation: ripple 0.6s ease-out;
      `;
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      
      this.style.position = 'relative';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
  
  // Add ripple animation
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes ripple {
      to {
        width: 200px;
        height: 200px;
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(rippleStyle);
});