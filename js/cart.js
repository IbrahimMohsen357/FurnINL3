// Minimal cart manager - simple, imperative, compatible API
(function () {
  var KEY = "furnINLCart";
  var cart = [];

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      cart.length = 0;
      if (raw) Array.prototype.push.apply(cart, JSON.parse(raw) || []);
    } catch (e) {
      cart.length = 0;
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch (e) {}
  }

  function computeCount() {
    return cart.reduce(function (s, it) {
      return s + (it.quantity || 0);
    }, 0);
  }

  function updateCounter() {
    var el = document.querySelector(".cart-counter");
    if (!el) return;
    var c = computeCount();
    el.textContent = c;
    el.style.display = c > 0 ? "flex" : "none";
  }

  function find(id) {
    return cart.find(function (i) {
      return i.id === id;
    });
  }

  function add(item) {
    var existing = find(item.id);
    if (existing)
      existing.quantity = (existing.quantity || 0) + (item.quantity || 1);
    else
      cart.push({
        id: item.id,
        name: item.name || "Product",
        price: item.price || 0,
        originalPrice: item.originalPrice || item.price || 0,
        image: item.image || "",
        quantity: item.quantity || 1,
        category: item.category || "",
      });
    save();
    updateCounter();
  }

  function remove(id) {
    var idx = cart.findIndex(function (i) {
      return i.id === id;
    });
    if (idx >= 0) {
      cart.splice(idx, 1);
      save();
      updateCounter();
    }
  }

  function updateQuantity(id, qty) {
    var it = find(id);
    if (!it) return;
    qty = parseInt(qty, 10) || 0;
    if (qty <= 0) {
      remove(id);
      return;
    }
    it.quantity = qty;
    save();
    updateCounter();
  }

  function checkout() {
    if (!cart.length) return false;
    // simulate checkout: clear cart and persist
    cart.length = 0;
    save();
    updateCounter();
    return true;
  }

  // Attach click handler for .add-btn (delegated)
  function bindAddButtons() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains("add-btn")) {
        var card = t.closest(".product-card") || t.closest(".product");
        var id = (card && card.dataset.productId) || "p" + Date.now();
        var name =
          (card &&
            (card.querySelector(".product-name") ||
              card.querySelector("h3") ||
              card.querySelector("h2")) &&
            (
              card.querySelector(".product-name") ||
              card.querySelector("h3") ||
              card.querySelector("h2")
            ).textContent) ||
          "Product";
        var priceText =
          (card &&
            (card.querySelector(".current-price") ||
              card.querySelector(".price")) &&
            (
              card.querySelector(".current-price") ||
              card.querySelector(".price")
            ).textContent) ||
          "0";
        var price = parseFloat(String(priceText).replace(/[^0-9.]/g, "")) || 0;
        var image =
          (card &&
            card.querySelector("img") &&
            card.querySelector("img").src) ||
          "";
        add({
          id: id,
          name: name.trim(),
          price: price,
          originalPrice: price,
          image: image,
          quantity: 1,
        });
        // small feedback
        if (t.tagName === "BUTTON") {
          var old = t.innerHTML;
          t.innerHTML = "ADDED";
          t.disabled = true;
          setTimeout(function () {
            t.innerHTML = old;
            t.disabled = false;
          }, 800);
        }
      }
    });
  }

  // Public API
  window.cartManager = {
    cart: cart,
    load: load,
    save: save,
    add: add,
    remove: remove,
    updateQuantity: updateQuantity,
    checkout: checkout,
  };

  // init
  load();
  document.addEventListener("DOMContentLoaded", function () {
    bindAddButtons();
    updateCounter();
  });
})();
//
