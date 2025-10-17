let currentForm = "login";
let isAnimating = false;

function switchToLogin() {
  if (currentForm === "login" || isAnimating) return;

  isAnimating = true;
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const loginTab = document.getElementById("loginTab");
  const signupTab = document.getElementById("signupTab");
  const container = document.querySelector(".form-container");

  // Exit animation for signup form
  signupForm.classList.add("exit-right");

  setTimeout(() => {
    signupForm.classList.remove("active", "exit-right");
    loginForm.classList.add("active");

    // Update tab buttons
    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    // Resize container for login
    container.classList.remove("signup-mode");

    currentForm = "login";
    isAnimating = false;
  }, 300);
}

function switchToSignup() {
  if (currentForm === "signup" || isAnimating) return;

  isAnimating = true;
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const loginTab = document.getElementById("loginTab");
  const signupTab = document.getElementById("signupTab");
  const container = document.querySelector(".form-container");

  // Exit animation for login form
  loginForm.classList.add("exit-left");

  setTimeout(() => {
    loginForm.classList.remove("active", "exit-left");
    signupForm.classList.add("active");

    // Update tab buttons
    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    // Resize container for signup
    container.classList.add("signup-mode");

    currentForm = "signup";
    isAnimating = false;
  }, 300);
}

function handleLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    showNotification("Please fill in all fields.", "error");
    return;
  }

  // Basic email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  if (!emailPattern.test(email)) {
    showNotification("Please enter a valid email address.", "error");
    return;
  }

  // Retrieve all registered users
  const users = JSON.parse(localStorage.getItem("usersData")) || [];
  const matchedUser = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );

  if (!matchedUser) {
    showNotification("No account found with this email. Please sign up first.", "error");
    return;
  }

  if (matchedUser.password !== password) {
    showNotification("Incorrect password. Please try again.", "error");
    return;
  }

  // Simulate login process
  const loginBtn = document.querySelector("#loginForm .form-btn");
  const originalText = loginBtn.innerHTML;
  loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
  loginBtn.disabled = true;

  setTimeout(() => {
    // Store session
    localStorage.setItem("userLoggedIn", "true");
    localStorage.setItem("userEmail", matchedUser.email);
    showNotification(`Welcome back, ${matchedUser.firstName}!`, "success");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  }, 2000);
}


function validateSignUp(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  if (!firstName || !lastName || !phone || !email || !password || !address) {
    showNotification("Please fill in all fields.", "error");
    return false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  if (!emailPattern.test(email)) {
    showNotification("Please enter a valid email address.", "error");
    return false;
  }

  if (password.length < 6) {
    showNotification("Password must be at least 6 characters long.", "error");
    return false;
  }

  const phonePattern = /^[\+]?[1-9][\d]{0,15}$/;
  if (!phonePattern.test(phone.replace(/\s/g, ""))) {
    showNotification("Please enter a valid phone number.", "error");
    return false;
  }

  // Get existing users
  const users = JSON.parse(localStorage.getItem("usersData")) || [];

  // Prevent duplicate email registration
  const existingUser = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );
  if (existingUser) {
    showNotification("This email is already registered. Please log in instead.", "error");
    return false;
  }

  // Simulate registration
  const signupBtn = document.querySelector("#signupForm .form-btn");
  const originalText = signupBtn.innerHTML;
  signupBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
  signupBtn.disabled = true;

  setTimeout(() => {
    // Save new user
    const newUser = {
      firstName,
      lastName,
      email,
      password, // store plain for demo (not for production)
      phone,
      address,
      registeredAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem("usersData", JSON.stringify(users));
    localStorage.setItem("userLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    showNotification(
      "Account created successfully! Welcome to FurnINL!",
      "success"
    );

    setTimeout(() => {
      window.location.href = "web3.html";
    }, 1500);
  }, 2000);

  return true;
}


// Notification system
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

// Add some entrance animations
window.addEventListener("load", function () {
  document.querySelector(".form-container").style.animation =
    "fadeInUp 0.6s ease-out";
  document.querySelector(".tab-buttons").style.animation =
    "fadeInUp 0.6s ease-out 0.2s both";
});
