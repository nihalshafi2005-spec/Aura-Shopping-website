// SECTION: Basic interactions and animation hooks

const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
const newsletterForm = document.querySelector('.footer-newsletter');
const yearSpan = document.getElementById('year');

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// SECTION: Mobile nav toggle
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// SECTION: Newsletter form (simulated)
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    if (!emailInput) return;

    const value = String(emailInput.value || '').trim();
    const isValid = /.+@.+\..+/.test(value);

    if (!isValid) {
      emailInput.focus();
      emailInput.setAttribute('aria-invalid', 'true');
      return;
    }

    emailInput.setAttribute('aria-invalid', 'false');
    emailInput.value = '';
    emailInput.placeholder = 'You\'re in. Watch this space.';
  });
}

// SECTION: Simple scroll reveal
const revealEls = document.querySelectorAll('.collection-card, .product-card, .stories-inner');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealEls.forEach((el) => {
  el.classList.add('will-reveal');
  revealObserver.observe(el);
});

// --- INTERACTIVITY & FEEDBACK LOGIC ---
function showToast(message) {
  let toast = document.createElement('div');
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.bottom = '24px';
  toast.style.right = '24px';
  toast.style.padding = '12px 24px';
  toast.style.background = 'var(--color-bg-elevated)';
  toast.style.color = 'var(--color-text-primary)';
  toast.style.border = '1px solid var(--color-border-subtle)';
  toast.style.borderRadius = 'var(--radius-sm)';
  toast.style.boxShadow = 'var(--shadow-strong)';
  toast.style.zIndex = '9999';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(10px)';
  toast.style.transition = 'all 0.3s ease';
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  }, 10);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
updateCartBadges();

function updateCartBadges() {
  localStorage.setItem('cartItems', JSON.stringify(cartItems));
  let count = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  document.querySelectorAll('.cart-badge').forEach(badge => {
    badge.textContent = count;
    if (count > 0) {
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }
  });
}

window.addToCart = function(id, productName, price, imgUrl, btn) {
  let qtyInput = btn.parentElement.querySelector('input[type="number"]');
  let qty = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
  if(qty <= 0) qty = 1;

  let existing = cartItems.find(item => item.id === id);
  if (existing) {
    existing.quantity += qty;
  } else {
    cartItems.push({ id, productName, price, imgUrl, quantity: qty });
  }
  
  updateCartBadges();
  showToast('Added ' + qty + 'x ' + productName + ' to cart!');
  
  let originalText = btn.textContent;
  btn.textContent = 'Added ✓';
  btn.style.background = 'var(--color-text-secondary)';
  btn.style.color = 'var(--color-bg-primary)';
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
    btn.style.color = '';
  }, 1500);
}

window.renderCart = function(containerId, totalId) {
  let container = document.getElementById(containerId);
  let totalEl = document.getElementById(totalId);
  if (!container) return;
  
  cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
  
  if (cartItems.length === 0) {
    container.innerHTML = `
       <div style="padding:40px; text-align:center; background: var(--color-bg-elevated); border-radius: var(--radius-md); border:1px solid var(--color-border-subtle);">
         <p>Your cart is empty.</p>
         <button class="btn btn-primary" style="margin-top:20px;" onclick="window.location.href='items.html'">Shop Now</button>
       </div>
    `;
    if(totalEl) totalEl.textContent = '$0.00';
    return;
  }
  
  let html = '';
  let formatTotal = 0;
  cartItems.forEach(item => {
    formatTotal += item.price * item.quantity;
    html += `
      <div style="display:flex; gap:16px; align-items:center; background: var(--color-bg-elevated); border-radius: var(--radius-sm); border:1px solid var(--color-border-subtle); padding: 12px; height: 120px;">
        <div style="width: 100px; height: 100%; border-radius: var(--radius-xs); background-image: url('${item.imgUrl}'); background-size: cover; background-position: center;"></div>
        <div style="flex: 1;">
          <h3 style="font-size: var(--font-size-sm); margin-bottom: 4px;">${item.productName}</h3>
          <p style="color: var(--color-accent-strong); font-weight: 600;">$${item.price}</p>
        </div>
        <div style="display:flex; align-items:center; gap: 8px;">
          <button class="btn-small" style="cursor:pointer; border-radius:999px; border:1px solid var(--color-border-subtle); background: var(--color-bg-primary);" onclick="updateItemQuantity('${item.id}', -1)">-</button>
          <span style="min-width: 20px; text-align:center;">${item.quantity}</span>
          <button class="btn-small" style="cursor:pointer; border-radius:999px; border:1px solid var(--color-border-subtle); background: var(--color-bg-primary);" onclick="updateItemQuantity('${item.id}', 1)">+</button>
          <button class="btn-small" style="cursor:pointer; margin-left: 12px; border-radius:999px; border:1px solid var(--color-accent); background: var(--color-accent-soft); color: var(--color-accent-strong);" onclick="removeItem('${item.id}')">Remove</button>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
  if(totalEl) totalEl.textContent = '$' + formatTotal.toFixed(2);
}

window.updateItemQuantity = function(id, delta) {
  let item = cartItems.find(i => i.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      cartItems = cartItems.filter(i => i.id !== id);
    }
  }
  updateCartBadges();
  window.renderCart('cart-items-container', 'cart-total');
}

window.removeItem = function(id) {
  cartItems = cartItems.filter(i => i.id !== id);
  updateCartBadges();
  showToast('Item removed from cart');
  window.renderCart('cart-items-container', 'cart-total');
}

window.toggleFavorite = function(btn) {
  let isFav = btn.classList.toggle('is-fav');
  if (isFav) {
    btn.style.color = 'var(--color-accent)';
    showToast('Saved to favorites');
  } else {
    btn.style.color = '';
    showToast('Removed from favorites');
  }
}

window.handleLogin = function(e) {
  e.preventDefault();
  showToast('Signing in...');
  setTimeout(() => {
    showToast('Success! Redirecting...');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  }, 1000);
}

// --- SEARCH AND FILTER LOGIC ---
const searchBar = document.getElementById('search-bar');
if (searchBar) {
  searchBar.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const products = document.querySelectorAll('.product-card');
    products.forEach(card => {
      const name = card.querySelector('.product-name').textContent.toLowerCase();
      if (name.includes(query)) card.style.display = '';
      else card.style.display = 'none';
    });
  });
}

const filterChips = document.querySelectorAll('.chip-filter');
if (filterChips.length > 0) {
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const category = chip.textContent.trim().toLowerCase();
      
      // Update active states purely for visual
      filterChips.forEach(c => {
         c.style.background = 'var(--color-bg-primary)';
         c.style.color = 'var(--color-text-primary)';
      });
      chip.style.background = 'var(--color-text-primary)';
      chip.style.color = 'var(--color-bg-primary)';
      
      if (category === 'all categories' || category === 'filters') {
         document.querySelectorAll('.product-card').forEach(card => card.style.display = '');
         document.querySelectorAll('.collections h2').forEach(h => {
             h.parentElement.style.display = '';
             let next = h.parentElement.nextElementSibling;
             if (next) next.style.display = '';
         });
         return;
      }
      
      document.querySelectorAll('.collections h2').forEach(h2 => {
         const secName = h2.textContent.toLowerCase();
         const headerDiv = h2.parentElement;
         const productRow = headerDiv.nextElementSibling;
         
         if (secName.includes(category)) {
           headerDiv.style.display = '';
           if(productRow) productRow.style.display = '';
         } else {
            headerDiv.style.display = 'none';
            if(productRow) productRow.style.display = 'none';
         }
      });
    });
  });
}
