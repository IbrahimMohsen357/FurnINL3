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
