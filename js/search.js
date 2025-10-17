// Lightweight SearchManager — with Dark Mode support
(function () {
  const products = [
    { id: 'chair-1', name: 'Wing Chair', category: 'Chair', image: 'images/download (2).jpeg' },
    { id: 'chair-2', name: 'Wooden Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=280&h=280&fit=crop' },
    { id: 'chair-3', name: 'Desk Chair', category: 'Chair', image: 'images/Amparo Executive Ergonomic Office Chair - HULALA HOME.jpeg' },
    { id: 'chair-4', name: 'Arm Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=280&h=280&fit=crop' },
    { id: 'chair-5', name: 'Modern Chair', category: 'Chair', image: 'images/Leather Upholstered Wingback Accent Chair with Pillows｜Homary.jpeg' },
    { id: 'chair-6', name: 'Lounge Chair', category: 'Chair', image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=280&h=280&fit=crop' },
    { id: 'chair-7', name: 'Vintage Chair', category: 'Chair', image: 'images/Green Chesterfield Highclere Flat Wing chair _ DesignerSofas4U.jpeg' },
    { id: 'chair-8', name: 'Office Chair', category: 'Chair', image: 'images/download 6.jpeg' },

    { id: 'sofa-1', name: 'Sectional Sofa', category: 'Sofa', image: 'images/Modern Full Grain Leather Sectional, Cream Genuine Leather Scandinavian Chaise Sofa.jpeg' },
    { id: 'sofa-2', name: 'Modern Sofa', category: 'Sofa', image: 'images/VIENNA SOFA.jpeg' },
    { id: 'sofa-3', name: 'Luxury Sofa', category: 'Sofa', image: 'images/download 3.jpeg' },
    { id: 'sofa-4', name: 'Loveseat', category: 'Sofa', image: 'images/Timber 66_5_ Loveseat - Olio Green.jpeg' },
    { id: 'sofa-5', name: 'Chesterfield Sofa', category: 'Sofa', image: 'images/Sofá Chesterfield.jpeg' },
    { id: 'sofa-6', name: 'Recliner Sofa', category: 'Sofa', image: 'images/download 1.jpeg' },
    { id: 'sofa-7', name: 'Ottoman Sofa', category: 'Sofa', image: 'images/Banc de chambre à coucher gris moderne Enoak avec revêtement en velours et pieds en bois｜Homary  FR.jpeg' },
    { id: 'sofa-8', name: 'Convertible Sofa', category: 'Sofa', image: 'images/1900mm Full Sleeper Sofa Leath-aire Upholstered Convertible Sofa Bed with Storage｜Homary  UK.jpeg' },

    { id: 'table-1', name: 'Dining Table', category: 'Table', image: 'images/The Bennett Dining Table.jpeg' },
    { id: 'table-2', name: 'Coffee Table', category: 'Table', image: 'images/Mid-Century Round Coffee Table (36_.jpeg' },
    { id: 'table-3', name: 'Side Table', category: 'Table', image: 'images/Chic 2 tier Small Round Table Perfect Sofa Side Bedroom - Temu.jpeg' },
    { id: 'table-4', name: 'Office Desk', category: 'Table', image: 'images/L Shape Wood Computer Desk Luxury Designer Funny Wooden Office Computer  wood table with Storage.jpeg' },
    { id: 'table-5', name: 'Console Table', category: 'Table', image: 'images/download 4.jpeg' },
    { id: 'table-6', name: 'Study Table', category: 'Table', image: 'images/Yves desk.jpeg' },
    { id: 'table-7', name: 'Bar Table', category: 'Table', image: 'images/Bar Table Solid Wood Bar Height Table Live Edge Table Unique Furniture Modern Bar Table Home Decor.jpeg' },
    { id: 'table-8', name: 'Folding Table', category: 'Table', image: 'images/Heavy Duty Wall Mounted Folding Table - Wooden Dining Table For Small Spaces  brown_grayWood_Manufactured Wood.jpeg' },
  ];

  function createResultsContainer(input) {
    const wrapper = input.parentElement;
    wrapper.style.position = 'relative';
    let results = wrapper.querySelector('.search-results');
    if (!results) {
      results = document.createElement('div');
      results.className = 'search-results';
      results.style.cssText = `
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(0, 0, 0, 0.05);
        border-radius: 0 0 16px 16px;
        max-height: 380px;
        overflow: auto;
        display: none;
        z-index: 9999;
        margin-top: 6px;
        width: 300px;
        max-width: calc(100vw - 32px);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
        padding: 6px 0;
        transition: all 0.25s ease, opacity 0.2s ease;
        animation: fadeIn 0.25s ease;
      `;

      const style = document.createElement('style');
      style.textContent = `
@keyframes fadeIn {
  from { opacity: 0; transform: translate(-50%, -10px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}
.search-result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  cursor: pointer;
  transition: all 0.25s ease;
  border-bottom: 1px solid rgba(0,0,0,0.03);
  background: transparent;
}
.search-result-item:hover {
  background: linear-gradient(90deg, rgba(243, 236, 227, 0.7), rgba(255, 255, 255, 0.5));
  transform: translateX(4px);
}
.search-result-item img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
  transition: transform 0.25s ease;
}
.search-result-item:hover img {
  transform: scale(1.05);
}
.search-result-item .title {
  font-weight: 700;
  color: #2b2b2b;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.search-result-item .subtitle {
  font-size: 12px;
  color: #8b634a;
}
.search-result-item .view {
  font-size: 12px;
  color: #999;
  transition: color 0.2s ease;
}
.search-result-item:hover .view {
  color: #8b634a;
}

/* 🌙 Dark Mode */
body.dark .search-results {
  background: rgba(26, 20, 14, 0.96);
  border: 1px solid rgba(245, 222, 179, 0.15);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8);
}
body.dark .search-result-item {
  border-bottom: 1px solid rgba(245, 222, 179, 0.05);
}
body.dark .search-result-item:hover {
  background: linear-gradient(90deg, rgba(230, 184, 106, 0.15), rgba(245, 222, 179, 0.1));
}
body.dark .search-result-item .title {
  color: var(--text-primary);
}
body.dark .search-result-item .subtitle {
  color: var(--gold);
}
body.dark .search-result-item .view {
  color: var(--text-light);
}
body.dark .search-result-item:hover .view {
  color: var(--gold);
}
      `;
      document.head.appendChild(style);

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
      .map(
        (p) => `
        <div class="search-result-item" data-id="${p.id}">
          <img src="${p.image}" alt="${p.name}">
          <div style="flex:1;min-width:0">
            <div class="title">${p.name}</div>
            <div class="subtitle">${p.category}</div>
          </div>
          <div class="view">View</div>
        </div>`
      )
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
      const found = products.filter((p) =>
        (p.name + ' ' + p.category).toLowerCase().includes(q)
      );
      renderResults(resultsEl, found, q);
      resultsEl.style.display = 'block';
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar-search-wrapper')) {
        resultsEl.style.display = 'none';
      }
    });

    resultsEl.addEventListener('click', (e) => {
      const item = e.target.closest('.search-result-item');
      if (item) {
        navigateTo(item.dataset.id);
      }
    });

    const scrollTo = sessionStorage.getItem('scrollToProduct');
    if (scrollTo) {
      setTimeout(() => {
        const el = document.querySelector(`[data-product-id="${scrollTo}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        sessionStorage.removeItem('scrollToProduct');
      }, 800);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
