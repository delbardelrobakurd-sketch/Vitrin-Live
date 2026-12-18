window.VitrinFeed = (function () {
  function render(items, options) {
    const grid = document.getElementById('feedGrid');
    if (!grid) return;

    const query = ((options && options.query) || '').trim().toLowerCase();
    const category = (options && options.category) || 'all';

    const filtered = (items || []).filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      const hay = ((item.title || '') + ' ' + (item.note || '') + ' ' + (item.price || '')).toLowerCase();
      const matchQuery = !query || hay.includes(query);
      return matchCat && matchQuery;
    });

    grid.innerHTML = '';

    if (!filtered.length) {
      const empty = document.createElement('p');
      empty.style.color = '#94a3b8';
      empty.style.gridColumn = '1 / -1';
      empty.textContent = window.VitrinI18n ? window.VitrinI18n.t('noResults') : 'موردی یافت نشد.';
      grid.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'feed-card';

      const img = document.createElement('img');
      img.className = 'feed-thumb';
      img.src = item.media_url || item.image_url || item.image || "./assets/logo.png";
      img.alt = item.title;
      img.loading = 'lazy';

      const title = document.createElement('h3');
      title.className = 'feed-title';
      title.textContent = item.title;

      const meta = document.createElement('div');
      meta.className = 'feed-meta';

      const catSpan = document.createElement('span');
      catSpan.textContent = item.category;

      const priceSpan = document.createElement('span');
      priceSpan.textContent = item.price || '';

      meta.appendChild(catSpan);
      meta.appendChild(priceSpan);

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(meta);

      card.addEventListener('click', function () {
        if (window.VitrinUI) window.VitrinUI.showItemDetail(item);
      });

      grid.appendChild(card);
    });
  }

  return { render };
})();
