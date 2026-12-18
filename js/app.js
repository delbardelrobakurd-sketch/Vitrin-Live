(function () {
  let state = {
    category: 'all',
    query: ''
  };

  function refreshFeed() {
    const items = window.VitrinStore ? window.VitrinStore.loadAll() : [];
    if (window.VitrinFeed) {
      window.VitrinFeed.render(items, state);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.VitrinI18n) {
      window.VitrinI18n.applyLang(window.VitrinI18n.getLang());
    }
    refreshFeed();

    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn && window.VitrinI18n) {
      langBtn.addEventListener('click', function () {
        const next = window.VitrinI18n.getLang() === 'fa' ? 'en' : 'fa';
        window.VitrinI18n.applyLang(next);
        refreshFeed();
      });
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.query = e.target.value || '';
        refreshFeed();
      });
    }

    const pills = document.getElementById('categoryPills');
    if (pills) {
      pills.addEventListener('click', function (e) {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        pills.querySelectorAll('.chip').forEach((el) => el.classList.remove('active'));
        chip.classList.add('active');
        state.category = chip.getAttribute('data-category') || 'all';
        refreshFeed();
      });
    }

    const createBtn = document.getElementById('openCreateBtn');
    if (createBtn && window.VitrinUI) {
      createBtn.addEventListener('click', function () {
        window.VitrinUI.openCreateModal(function () {
          refreshFeed();
        });
      });
    }

    const resetBtn = document.getElementById('resetSampleDataBtn');
    if (resetBtn && window.VitrinStore) {
      resetBtn.addEventListener('click', function () {
        window.VitrinStore.resetItems();
        refreshFeed();
        if (window.VitrinModal) window.VitrinModal.close('ownerModal');
      });
    }
  });
})();

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (!window.VitrinStore || typeof window.VitrinStore.syncFromCloud !== "function") return;
    window.VitrinStore.syncFromCloud().then(function () {
      if (typeof refreshFeed === "function") refreshFeed();
    });
    if (window.VitrinDB && typeof window.VitrinDB.subscribePosts === "function") {
      window.VitrinDB.subscribePosts(function () {
        window.VitrinStore.syncFromCloud().then(function () {
          if (typeof refreshFeed === "function") refreshFeed();
        });
      });
    }
  });
})();


document.addEventListener("submit", function (e) {
  const form = e.target;
  if (!(form instanceof HTMLFormElement)) return;
  const uploaded = (form.dataset && form.dataset.uploadedMediaUrl) || window.__VITRIN_LAST_UPLOAD_URL;
  if (!uploaded) return;
  ["media_url", "image_url"].forEach((name) => {
    let input = form.querySelector(`[name="${name}"]`);
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      form.appendChild(input);
    }
    input.value = uploaded;
  });
}, true);
