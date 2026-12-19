(function () {
  const STATE_KEY = "vitrin_bigo_state_v1";
  const defaultState = {
    tab: "Popular",
    view: "feed",
    coins: 720,
    fans: 128,
    following: 44,
    friends: 19,
    pkSeconds: 146,
    realmatchIndex: 0
  };

  function loadState() {
    try {
      return Object.assign({}, defaultState, JSON.parse(localStorage.getItem(STATE_KEY) || "{}"));
    } catch (_) {
      return Object.assign({}, defaultState);
    }
  }

  function saveState(st) {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function injectStyles() {
    if (document.getElementById("vitrinBigoStyles")) return;
    const style = document.createElement("style");
    style.id = "vitrinBigoStyles";
    style.textContent = `
      .vbl-tabs{display:flex;gap:8px;overflow-x:auto;padding:8px 2px 12px;scrollbar-width:none}
      .vbl-tab{background:#111827;color:#cbd5e1;border:1px solid rgba(251,191,36,.22);border-radius:999px;padding:6px 14px;font-size:12px;white-space:nowrap;cursor:pointer}
      .vbl-tab.active{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#090d16;font-weight:700;border-color:transparent}
      .vbl-dock{position:fixed;bottom:0;left:0;right:0;z-index:90;display:grid;grid-template-columns:repeat(5,1fr);align-items:center;background:rgba(7,13,26,.96);backdrop-filter:blur(10px);border-top:1px solid rgba(251,191,36,.2);padding:6px 4px env(safe-area-inset-bottom)}
      .vbl-dock button{background:none;border:none;color:#94a3b8;font-size:11px;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;padding:4px}
      .vbl-dock button.active{color:#fbbf24;font-weight:700}
      .vbl-gala{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#fde68a,#f59e0b,#e11d48);color:#090d16;font-weight:800;font-size:11px;margin:-18px auto 0;box-shadow:0 6px 20px rgba(245,158,11,.4)}
      body{padding-bottom:74px}
      .vbl-panel{margin:12px 0;background:#0f172a;border:1px solid rgba(251,191,36,.22);border-radius:16px;padding:14px;color:#f8fafc}
      .vbl-pk-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
      .vbl-pk-box{background:#162033;border-radius:12px;padding:10px;text-align:center;border:1px solid rgba(236,72,153,.35)}
      .vbl-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;margin:10px 0 14px}
      .vbl-stats div{background:#162033;border-radius:12px;padding:8px}
      .vbl-menu-item{display:flex;justify-content:space-between;align-items:center;padding:11px 4px;border-bottom:1px solid rgba(148,163,184,.12);font-size:13px}
      .vbl-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
      .vbl-chip{background:#1e293b;border-radius:999px;padding:4px 10px;font-size:11px;color:#fde68a}
      .vbl-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
    `;
    document.head.appendChild(style);
  }

  function renderTabs(state, onSelect) {
    const anchor = document.getElementById("feedGrid");
    if (!anchor || document.getElementById("vblTabsBar")) return;
    const bar = document.createElement("div");
    bar.id = "vblTabsBar";
    bar.className = "vbl-tabs";
    ["Popular", "Hot", "Live", "Dating", "Explore", "Iran"].forEach((name) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vbl-tab" + (state.tab === name ? " active" : "");
      btn.textContent = name;
      btn.addEventListener("click", () => {
        bar.querySelectorAll(".vbl-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.tab = name;
        saveState(state);
        onSelect(name);
      });
      bar.appendChild(btn);
    });
    anchor.parentNode.insertBefore(bar, anchor);
  }

  function ensureOverlayHost() {
    let host = document.getElementById("vblOverlayHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "vblOverlayHost";
      const grid = document.getElementById("feedGrid");
      if (grid && grid.parentNode) grid.parentNode.insertBefore(host, grid);
    }
    return host;
  }

  function renderView(state) {
    const host = ensureOverlayHost();
    const grid = document.getElementById("feedGrid");
    const tabs = document.getElementById("vblTabsBar");

    if (state.view === "feed" || state.view === "party") {
      host.innerHTML = "";
      if (grid) grid.style.display = "";
      if (tabs) tabs.style.display = "";
      if (state.view === "party") {
        const mm = String(Math.floor(state.pkSeconds / 60)).padStart(2, "0");
        const ss = String(state.pkSeconds % 60).padStart(2, "0");
        host.innerHTML = `
          <div class="vbl-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>چالش PK زنده</strong>
              <span class="vbl-chip">${mm}:${ss}</span>
            </div>
            <div class="vbl-pk-grid">
              <div class="vbl-pk-box"><div>میزبان ۱</div><strong>897 امتیاز</strong></div>
              <div class="vbl-pk-box"><div>میزبان ۲</div><strong>742 امتیاز</strong></div>
            </div>
          </div>`;
      }
      return;
    }

    if (grid) grid.style.display = "none";
    if (tabs) tabs.style.display = "none";

    if (state.view === "gala") {
      const profiles = [
        { name: "سارا • میزبان", tags: ["24", "168cm", "تهران", "PK Active"] },
        { name: "رها • موزیک", tags: ["22", "164cm", "شیراز", "Audio Room"] },
        { name: "نیکا • گیم", tags: ["26", "170cm", "اصفهان", "VIP"] }
      ];
      const p = profiles[state.realmatchIndex % profiles.length];
      host.innerHTML = `
        <div class="vbl-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>Realmatch • کشف سریع</strong>
            <span class="vbl-chip">آنلاین</span>
          </div>
          <h3 style="margin:12px 0 6px;">${p.name}</h3>
          <div class="vbl-chips">${p.tags.map((t) => `<span class="vbl-chip">${t}</span>`).join("")}</div>
          <div class="vbl-actions">
            <button type="button" class="btn" id="vblSkipBtn">رد کردن</button>
            <button type="button" class="btn btn-primary" id="vblLikeBtn">علاقه‌مندی ❤️</button>
          </div>
        </div>`;
      document.getElementById("vblSkipBtn").onclick = () => { state.realmatchIndex++; saveState(state); renderView(state); };
      document.getElementById("vblLikeBtn").onclick = () => { state.following++; state.realmatchIndex++; saveState(state); renderView(state); };
      return;
    }

    if (state.view === "chats") {
      host.innerHTML = `
        <div class="vbl-panel">
          <strong>پیام‌ها و اتاق‌های اخیر</strong>
          <div class="vbl-menu-item"><span>پشتیبانی ویترین</span><span class="vbl-chip">1 جدید</span></div>
          <div class="vbl-menu-item"><span>اتاق PK شبانه</span><span>فعال</span></div>
          <div class="vbl-menu-item"><span>باشگاه هدایا</span><span>آنلاین</span></div>
        </div>`;
      return;
    }

    host.innerHTML = `
      <div class="vbl-panel">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="./assets/logos/woman-glamour.svg" alt="پروفایل" style="width:52px;height:52px;border-radius:50%;object-fit:cover;" />
          <div>
            <strong>حساب مهمان Vitrin</strong>
            <div style="font-size:12px;color:#94a3b8;">موجودی سکه: ${state.coins}</div>
          </div>
        </div>
        <div class="vbl-stats">
          <div><strong>${state.fans}</strong><div style="font-size:11px;color:#94a3b8;">Fans</div></div>
          <div><strong>${state.following}</strong><div style="font-size:11px;color:#94a3b8;">Following</div></div>
          <div><strong>${state.friends}</strong><div style="font-size:11px;color:#94a3b8;">Friends</div></div>
        </div>
        ${["Creator Center", "Wallet", "Item Bag", "SVIP", "Task Center", "Fans Group", "Ranking", "Safety Center"]
          .map((item) => `<div class="vbl-menu-item"><span>${item}</span><span>‹</span></div>`).join("")}
      </div>`;
  }

  function renderDock(state) {
    if (document.getElementById("vblBottomDock")) return;
    const dock = document.createElement("nav");
    dock.id = "vblBottomDock";
    dock.className = "vbl-dock";
    const items = [
      { key: "feed", label: "زنده" },
      { key: "party", label: "PK / روم" },
      { key: "gala", label: "GALA", cls: "vbl-gala" },
      { key: "chats", label: "چت" },
      { key: "me", label: "من" }
    ];
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.view = it.key;
      if (it.cls) btn.className = it.cls;
      if (state.view === it.key) btn.classList.add("active");
      btn.textContent = it.label;
      btn.addEventListener("click", () => {
        state.view = it.key;
        saveState(state);
        dock.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.view === it.key));
        renderView(state);
      });
      dock.appendChild(btn);
    });
    document.body.appendChild(dock);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const state = loadState();
    injectStyles();
    renderTabs(state, function (tab) {
      const cat = tab === "Live" ? "live" : "all";
      const items = window.VitrinStore ? window.VitrinStore.loadAll() : [];
      if (window.VitrinFeed && typeof window.VitrinFeed.render === "function") {
        window.VitrinFeed.render(items, { category: cat, query: "" });
      }
    });
    renderDock(state);
    renderView(state);
    setInterval(function () {
      state.pkSeconds = state.pkSeconds > 0 ? state.pkSeconds - 1 : 180;
      if (state.view === "party") renderView(state);
    }, 1000);
  });
})();
