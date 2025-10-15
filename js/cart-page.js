// Minimal cart page renderer
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    if (window.cartManager) renderCartPage();
  }, 50);
});

function renderCartPage() {
  var container = document.getElementById("cartContent");
  if (!container) return;
  var cart = (window.cartManager && window.cartManager.cart) || [];
  if (!cart.length) {
    container.innerHTML =
      '<div class="cart-empty"><i class="fas fa-shopping-cart"></i><h3>Your cart is empty</h3><a href="index.html" class="continue-shopping-btn">Continue Shopping</a></div>';
    return;
  }

  var subtotal = cart.reduce(function (s, it) {
    return s + (it.price || 0) * (it.quantity || 0);
  }, 0);
  var itemsHtml = cart
    .map(function (it) {
      return (
        '<div class="cart-item" data-product-id="' +
        it.id +
        '">\n' +
        '<div class="cart-item-image"><img src="' +
        (it.image || "") +
        '" alt="' +
        (it.name || "") +
        '"></div>\n' +
        '<div class="cart-item-details">\n' +
        '<div class="cart-item-name">' +
        (it.name || "") +
        "</div>\n" +
        '<div class="cart-item-category">' +
        (it.category || "") +
        "</div>\n" +
        '<div class="cart-item-price">$' +
        ((it.price || 0) * (it.quantity || 0)).toFixed(2) +
        "</div>\n" +
        "</div>\n" +
        '<div class="cart-item-controls">\n' +
        '<div class="quantity-controls">\n' +
        '<button class="quantity-btn" data-op="-">-</button>\n' +
        '<input class="quantity-input" type="number" value="' +
        (it.quantity || 1) +
        '" min="1">\n' +
        '<button class="quantity-btn" data-op="+">+</button>\n' +
        "</div>\n" +
        '<button class="remove-item"><i class="fas fa-times"></i></button>\n' +
        "</div>\n" +
        "</div>"
      );
    })
    .join("\n");

  container.innerHTML =
    '<div class="cart-content">' +
    '<div class="cart-items-section">' +
    itemsHtml +
    "</div>" +
    '<div class="cart-summary-section">' +
    "<h3>Order Summary</h3>" +
    '<div class="summary-item"><span>Subtotal</span><span class="summary-subtotal">$' +
    subtotal.toFixed(2) +
    "</span></div>" +
    '<div class="summary-item"><span>Shipping</span><span>FREE</span></div>' +
    '<div class="summary-item total"><span>Total</span><span class="summary-total">$' +
    subtotal.toFixed(2) +
    "</span></div>" +
    '<button class="checkout-btn">Proceed to Checkout</button>' +
    "</div>" +
    "</div>";

  // bind events inside cart page
  container.querySelectorAll(".quantity-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var itemEl = btn.closest(".cart-item");
      var id = itemEl && itemEl.dataset.productId;
      if (!id) return;
      var input = itemEl.querySelector(".quantity-input");
      var cur = parseInt(input.value || "1", 10) || 1;
      var op = btn.dataset.op;
      var next = op === "+" ? cur + 1 : Math.max(1, cur - 1);
      input.value = next;
      if (window.cartManager) {
        window.cartManager.updateQuantity(id, next);
      }
      // update price and summary
      var it =
        (window.cartManager &&
          window.cartManager.cart.find(function (x) {
            return x.id === id;
          })) ||
        null;
      if (it) {
        itemEl.querySelector(".cart-item-price").textContent =
          "$" + ((it.price || 0) * (it.quantity || 0)).toFixed(2);
        updateSummary();
      } else {
        itemEl.remove();
        updateSummary();
      }
    });
  });

  container.querySelectorAll(".quantity-input").forEach(function (input) {
    input.addEventListener("change", function () {
      var itemEl = input.closest(".cart-item");
      var id = itemEl && itemEl.dataset.productId;
      var v = parseInt(input.value || "1", 10) || 1;
      if (window.cartManager) window.cartManager.updateQuantity(id, v);
      var it =
        (window.cartManager &&
          window.cartManager.cart.find(function (x) {
            return x.id === id;
          })) ||
        null;
      if (it)
        itemEl.querySelector(".cart-item-price").textContent =
          "$" + ((it.price || 0) * (it.quantity || 0)).toFixed(2);
      updateSummary();
    });
  });

  container.querySelectorAll(".remove-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var itemEl = btn.closest(".cart-item");
      var id = itemEl && itemEl.dataset.productId;
      if (!id) return;
      if (window.cartManager) window.cartManager.remove(id);
      itemEl.remove();
      updateSummary();
      if (!window.cartManager.cart.length) renderCartPage();
    });
  });

  // checkout button handler
  var checkoutBtn = container.querySelector(".checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      if (window.cartManager && window.cartManager.checkout) {
        var ok = window.cartManager.checkout();
        if (ok) {
          alert("Checkout successful. Thank you for your order!");
          renderCartPage();
        } else {
          alert("Your cart is empty.");
        }
      }
    });
  }

  function updateSummary() {
    var cart = (window.cartManager && window.cartManager.cart) || [];
    var subtotal = cart.reduce(function (s, it) {
      return s + (it.price || 0) * (it.quantity || 0);
    }, 0);
    var subEls = container.querySelectorAll(".summary-subtotal");
    subEls.forEach(function (el) {
      el.textContent = "$" + subtotal.toFixed(2);
    });
    var totEls = container.querySelectorAll(".summary-total");
    totEls.forEach(function (el) {
      el.textContent = "$" + subtotal.toFixed(2);
    });
  }
}
