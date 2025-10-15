// Simple Favorites (procedural, easy to follow)
(function () {
  const STORAGE_KEY = "furnINLFavorites";
  let favorites = loadFavorites();

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {}
  }

  function getProductData(productCard) {
    if (!productCard) return null;
    const id = productCard.dataset.productId || `product-${Date.now()}`;
    const name =
      productCard.querySelector(".product-name")?.textContent || "Unknown";
    const category =
      productCard.querySelector(".product-category")?.textContent || "Unknown";
    const priceText =
      productCard.querySelector(".current-price")?.textContent || "$0";
    const originalText =
      productCard.querySelector(".original-price")?.textContent || priceText;
    const image = productCard.querySelector(".product-image")?.src || "";
    return {
      id,
      name,
      category,
      price: parseFloat(String(priceText).replace(/[^0-9.]/g, "")) || 0,
      originalPrice:
        parseFloat(String(originalText).replace(/[^0-9.]/g, "")) || 0,
      image,
    };
  }

  function updateFavoritesDisplay() {
    const counter = document.querySelector(".favorites-counter");
    if (counter) counter.textContent = favorites.length;

    // update heart icons on product cards
    document.querySelectorAll(".product-card").forEach((card) => {
      const pid = card.dataset.productId;
      const heart = card.querySelector(".fa-heart");
      if (!heart) return;
      const favorited = favorites.some((f) => f.id === pid);
      heart.classList.toggle("fas", favorited);
      heart.classList.toggle("far", !favorited);
    });
  }

  function renderFavoritesPage() {
    if (!window.location.pathname.includes("favorites.html")) return;
    const container = document.getElementById("favoritesContent");
    if (!container) return;

    if (favorites.length === 0) {
      container.innerHTML = `
        <div class="favorites-empty">
          <i class="fas fa-heart"></i>
          <h3>No favorites yet</h3>
          <p>Start adding items to your favorites by clicking the heart icon on any product.</p>
          <a href="index.html" class="continue-shopping-btn">Start Shopping</a>
        </div>
      `;
      return;
    }

    const html = favorites
      .map(
        (item) => `
      <div class="favorite-item" data-product-id="${item.id}">
        <div class="favorite-item-image"><img src="${item.image}" alt="${
          item.name
        }" loading="lazy"></div>
        <div class="favorite-item-details">
          <h3>${item.name}</h3>
          <p class="favorite-item-category">${item.category}</p>
          <div class="favorite-item-price"><span>$${item.price.toFixed(
            2
          )}</span>
            ${
              item.originalPrice > item.price
                ? `<span style="text-decoration:line-through;color:#999;margin-left:10px">$${item.originalPrice.toFixed(
                    2
                  )}</span>`
                : ""
            }
          </div>
        </div>
        <div class="favorite-item-actions">
          <button class="add-to-cart-btn">Add to Cart</button>
          <button class="remove-favorite-btn" title="Remove from favorites"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `
      )
      .join("");

    container.innerHTML = `<div class="favorites-grid">${html}</div>`;
  }

  function addToFavorites(productCard) {
    const data = getProductData(productCard);
    if (!data) return;
    if (favorites.some((f) => f.id === data.id)) return;
    favorites.push(data);
    saveFavorites();
    showNotification("Added to favorites!", "success");
    updateFavoritesDisplay();
    renderFavoritesPage();
  }

  function removeFromFavorites(productId) {
    favorites = favorites.filter((f) => f.id !== productId);
    saveFavorites();
    showNotification("Removed from favorites", "info");
    // update any heart icons belonging to that product id
    document
      .querySelectorAll(`[data-product-id="${productId}"] .fa-heart`)
      .forEach((icon) => {
        icon.classList.remove("fas");
        icon.classList.add("far");
      });
    updateFavoritesDisplay();
    renderFavoritesPage();
  }

  function toggleFavorite(productCard) {
    const pid = productCard.dataset.productId;
    if (!pid) return;
    const isFav = favorites.some((f) => f.id === pid);
    if (isFav) removeFromFavorites(pid);
    else addToFavorites(productCard);
  }

  function addToCartFromFavorites(productId) {
    const fav = favorites.find((f) => f.id === productId);
    if (!fav) return;
    if (window.cartManager) {
      const productCard = document.querySelector(
        `[data-product-id="${productId}"]`
      );
      if (productCard) {
        window.cartManager.addToCart(productCard);
        showNotification("Added to cart!", "success");
      }
    } else {
      showNotification("Cart functionality not available", "error");
    }
  }

  function showNotification(message, type = "info") {
    document.querySelectorAll(".notification").forEach((n) => n.remove());
    const n = document.createElement("div");
    n.className = `notification notification-${type}`;
    n.innerHTML = `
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
      <button class="notification-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    `;
    if (!document.getElementById("notification-styles")) {
      const s = document.createElement("style");
      s.id = "notification-styles";
      s.textContent = `
        .notification { position: fixed; top: 20px; right: 20px; background: white; border-radius: 12px; padding: 12px 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.12); z-index:10000; display:flex; align-items:center; gap:10px; min-width:260px; border-left:4px solid; }
        .notification-success{border-left-color:#27ae60} .notification-error{border-left-color:#e74c3c} .notification-info{border-left-color:#3498db}
        .notification-content{display:flex;align-items:center;gap:10px}
        .notification-close{background:none;border:none;cursor:pointer;color:#666}
      `;
      document.head.appendChild(s);
    }
    document.body.appendChild(n);
    setTimeout(() => {
      if (n.parentElement) n.remove();
    }, 3000);
  }

  // Single delegated click handler for favorites-related actions
  document.addEventListener("click", (e) => {
    // heart click on product card
    const heart =
      e.target.closest(".heart-icon") || e.target.closest(".fa-heart");
    if (heart) {
      const productCard = heart.closest(".product-card");
      if (productCard) {
        e.preventDefault();
        toggleFavorite(productCard);
        return;
      }
    }

    // remove from favorites on favorites page
    const removeBtn = e.target.closest(".remove-favorite-btn");
    if (removeBtn) {
      const favItem = removeBtn.closest(".favorite-item");
      if (favItem) removeFromFavorites(favItem.dataset.productId);
      return;
    }

    // add to cart from favorites page
    const addBtn = e.target.closest(".add-to-cart-btn");
    if (addBtn) {
      const favItem = addBtn.closest(".favorite-item");
      if (favItem) addToCartFromFavorites(favItem.dataset.productId);
      return;
    }
  });

  // initial render after DOM ready
  function init() {
    updateFavoritesDisplay();
    renderFavoritesPage();
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();

  // expose minimal API
  window.favoritesManager = {
    getFavorites: () => favorites,
    addToFavorites: (card) => addToFavorites(card),
    removeFromFavorites: (id) => removeFromFavorites(id),
    addToCartFromFavorites: (id) => addToCartFromFavorites(id),
  };
})();
