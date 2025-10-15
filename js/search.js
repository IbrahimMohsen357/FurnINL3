// Lightweight SearchManager — simplified and easy to maintain
(function () {
  const products = [
    { id: 'chair-1', name: 'Wing Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=280&h=280&fit=crop' },
    { id: 'chair-2', name: 'Wooden Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=280&h=280&fit=crop' },
    { id: 'chair-3', name: 'Desk Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=280&h=280&fit=crop' },
    { id: 'chair-4', name: 'Arm Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=280&h=280&fit=crop' },
    { id: 'chair-5', name: 'Modern Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=280&h=280&fit=crop' },
    { id: 'chair-6', name: 'Lounge Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=280&h=280&fit=crop' },
    { id: 'chair-7', name: 'Vintage Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aaa4c4a8?w=280&h=280&fit=crop' },
    { id: 'chair-8', name: 'Office Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=280&h=280&fit=crop' },

    { id: 'sofa-1', name: 'Sectional Sofa', category: 'Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop' },
    { id: 'sofa-2', name: 'Modern Sofa', category: 'Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop&crop=faces' },
    { id: 'sofa-3', name: 'Luxury Sofa', category: 'Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop&crop=entropy' },
    { id: 'sofa-4', name: 'Loveseat', category: 'Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop&crop=center' },
    { id: 'sofa-5', name: 'Chesterfield Sofa', category: 'Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop&crop=left' },
    { id: 'sofa-6', name: 'Recliner Sofa', category: 'Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop&crop=right' },
    { id: 'sofa-7', name: 'Ottoman Sofa', category: 'Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop&crop=top' },
    { id: 'sofa-8', name: 'Convertible Sofa', category: 'Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop&crop=bottom' },

    { id: 'table-1', name: 'Dining Table', category: 'Table', image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=280&h=280&fit=crop' },
    { id: 'table-2', name: 'Coffee Table', category: 'Table', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=280&h=280&fit=crop' },
    { id: 'table-3', name: 'Side Table', category: 'Table', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=280&h=280&fit=crop' },
    { id: 'table-4', name: 'Office Desk', category: 'Table', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=280&h=280&fit=crop' },
    { id: 'table-5', name: 'Console Table', category: 'Table', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=280&h=280&fit=crop' },
    { id: 'table-6', name: 'Study Table', category: 'Table', image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=280&h=280&fit=crop' },
    { id: 'table-7', name: 'Bar Table', category: 'Table', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aaa4c4a8?w=280&h=280&fit=crop' },
    { id: 'table-8', name: 'Folding Table', category: 'Table', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=280&h=280&fit=crop' },
  ];

  function createResultsContainer(input) {
    const wrapper = input.parentElement;
    wrapper.style.position = 'relative';
    let results = wrapper.querySelector('.search-results');
    if (!results) {
      results = document.createElement('div');
  results.className = 'search-results';
  // Wider results box, centered under the input. Responsive for small screens.
  results.style.cssText = 'position:absolute;top:100%;left:50%;transform:translateX(-50%);background:#fff;border:1px solid rgba(0,0,0,0.06);border-radius:10px;max-height:360px;overflow:auto;display:none;z-index:9999;margin-top:8px;width:560px;max-width:calc(100vw - 32px);box-shadow:0 12px 40px rgba(0,0,0,0.08);padding:6px 0;';
      wrapper.appendChild(results);
    }
    return results;
  }

  function renderResults(resultsEl, items, query) {
    if (!items.length) {
      resultsEl.innerHTML = `<div style="padding:20px;color:#666;text-align:center">No results for "${query}"</div>`;
      return;
    }

    resultsEl.innerHTML = items
      .slice(0, 8)
      .map((p) => {
  const img = p.image ? `<img src="${p.image}" alt="${p.name}" style="width:64px;height:64px;object-fit:cover;border-radius:8px;margin-right:12px">` : '';
        return `
          <div class="search-result-item" data-id="${p.id}" style="display:flex;align-items:center;gap:12px;padding:10px 12px;cursor:pointer;border-bottom:1px solid rgba(0,0,0,0.03)">
            ${img}
            <div style="flex:1;min-width:0">
              <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</div>
              <div style="font-size:12px;color:#8b634a">${p.category}</div>
            </div>
            <div style="font-size:12px;color:#999">View</div>
          </div>`;
      })
      .join('');
  }

  function navigateTo(productId) {
    const p = products.find((x) => x.id === productId);
    if (!p) return;
    let target = 'index.html';
    if (p.category.toLowerCase() === 'chair') target = 'Chairs.html';
    if (p.category.toLowerCase() === 'sofa') target = 'Sofas.html';
    if (p.category.toLowerCase() === 'table') target = 'Tabels.html';

    sessionStorage.setItem('scrollToProduct', productId);
    window.location.href = target;
  }

  function init() {
    const input = document.querySelector('.navbar-search');
    if (!input) return;

    const resultsEl = createResultsContainer(input);

    input.addEventListener('input', function (e) {
      const q = (e.target.value || '').trim().toLowerCase();
      if (q.length < 2) {
        resultsEl.style.display = 'none';
        return;
      }
      const found = products.filter((p) => (p.name + ' ' + p.category).toLowerCase().includes(q));
      renderResults(resultsEl, found, q);
      resultsEl.style.display = 'block';
    });

    // Click outside to close
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar-search-wrapper')) {
        resultsEl.style.display = 'none';
      }
    });

    // Click on result
    resultsEl.addEventListener('click', (e) => {
      const item = e.target.closest('.search-result-item');
      if (item) {
        const id = item.dataset.id;
        navigateTo(id);
      }
    });

    // On load: scroll to product if set
    const scrollTo = sessionStorage.getItem('scrollToProduct');
    if (scrollTo) {
      setTimeout(() => {
        const el = document.querySelector(`[data-product-id="${scrollTo}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        sessionStorage.removeItem('scrollToProduct');
      }, 800);
    }
  }

  // Initialize when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

