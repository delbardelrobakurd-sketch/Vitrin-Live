(function () {
  const RANK_KEY = "vitrin_rank_state_v1";

  const RANKS = [
    { minLevel: 1,  title: "تازه‌وارد",      badge: "🌱" },
    { minLevel: 5,  title: "برنزی",         badge: "🥉" },
    { minLevel: 10, title: "نقره‌ای",        badge: "🥈" },
    { minLevel: 20, title: "طلایی VIP",     badge: "🥇" },
    { minLevel: 30, title: "الماس",         badge: "💎" },
    { minLevel: 50, title: "افسانه ویترین", badge: "👑" }
  ];

  const UPGRADES = [
    { id: "frame_gold",  title: "قاب طلایی پروفایل", coins: 250, xp: 300 },
    { id: "vip_badge",   title: "نشان VIP ماهانه",   coins: 500, xp: 700 },
    { id: "entry_fx",    title: "ورود ویژه به روم",  coins: 1000, xp: 1500 }
  ];

  function loadRank() {
    try {
      return Object.assign({ xp: 0, level: 1, title: "تازه‌وارد", owned: [] }, JSON.parse(localStorage.getItem(RANK_KEY) || "{}"));
    } catch (_) {
      return { xp: 0, level: 1, title: "تازه‌وارد", owned: [] };
    }
  }

  function saveRank(st) {
    st.level = Math.max(1, Math.floor(st.xp / 500) + 1);
    const match = RANKS.slice().reverse().find((r) => st.level >= r.minLevel) || RANKS[0];
    st.title = match.title;
    st.badge = match.badge;
    try { localStorage.setItem(RANK_KEY, JSON.stringify(st)); } catch (_) {}
    return st;
  }

  function addXp(amount) {
    const st = loadRank();
    st.xp += Math.max(0, Number(amount || 0));
    return saveRank(st);
  }

  function mountRankCard() {
    const host = document.getElementById("vblOverlayHost");
    const dock = document.getElementById("vblBottomDock");
    if (!host || !dock || document.getElementById("vitrinRankCard")) return;

    const card = document.createElement("div");
    card.id = "vitrinRankCard";
    card.className = "vbl-panel";
    card.style.display = "none";

    const render = () => {
      const st = saveRank(loadRank());
      const progressPct = Math.min(100, Math.round(((st.xp % 500) / 500) * 100));
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong>${st.badge} سطح ${st.level} • ${st.title}</strong>
          <span class="vbl-chip">${st.xp} XP</span>
        </div>
        <div style="height:8px;border-radius:999px;background:#1e293b;overflow:hidden;margin-bottom:12px;">
          <div style="height:100%;width:${progressPct}%;background:linear-gradient(90deg,#f59e0b,#ec4899);"></div>
        </div>
        <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">
          برای رسیدن به مقام بالاتر باید در اتاق‌ها فعالیت کنید یا آپشن‌های زیر را تهیه نمایید:
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${UPGRADES.map((u) => {
            const has = st.owned.includes(u.id);
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;background:#162033;padding:8px 10px;border-radius:10px;font-size:12px;">
                <span>${u.title} (+${u.xp} XP)</span>
                <button type="button" class="btn ${has ? "" : "btn-primary"} vrank-buy" data-id="${u.id}" data-coins="${u.coins}" data-xp="${u.xp}" ${has ? "disabled" : ""} style="padding:4px 8px;font-size:11px;">
                  ${has ? "فعال" : u.coins + " سکه"}
                </button>
              </div>`;
          }).join("")}
        </div>
      `;

      card.querySelectorAll(".vrank-buy").forEach((btn) => {
        btn.onclick = async () => {
          const coins = Number(btn.dataset.coins || 0);
          const xp = Number(btn.dataset.xp || 0);
          const id = btn.dataset.id;
          const client = (window.VitrinDB && window.VitrinDB.client) || window.supabaseClient || null;
          let rpcOk = false;
          if (client && typeof client.rpc === "function") {
            try {
              const { data, error } = await client.rpc("purchase_upgrade_atomic", {
                p_upgrade_id: id,
                p_coins: coins,
                p_xp_gain: xp
              });
              if (!error && data && data.ok) {
                rpcOk = true;
                if (window.VitrinAuthWallet && typeof window.VitrinAuthWallet.fetchCloudWallet === "function") {
                  const w = await window.VitrinAuthWallet.fetchCloudWallet();
                  const el = document.getElementById("vwpCoins");
                  if (w && el) el.textContent = w.coins;
                }
              } else if (data && data.message) {
                return alert(data.message);
              }
            } catch (_) {}
          }
          if (!rpcOk && window.VitrinWallet) {
            const res = window.VitrinWallet.spendCoins(coins);
            if (!res.ok) return alert(res.reason);
            const el = document.getElementById("vwpCoins");
            if (el) el.textContent = res.wallet.coins;
          }
          const cur = loadRank();
          if (!cur.owned.includes(id)) cur.owned.push(id);
          cur.xp = rpcOk ? cur.xp : (cur.xp + xp);
          saveRank(cur);
          alert("آپشن فعال شد و امتیاز مقام شما افزایش یافت!");
          render();
        };
      });
    };

    const syncVisibility = () => {
      const activeDock = document.querySelector("#vblBottomDock button.active");
      const isMe = activeDock && activeDock.dataset.view === "me";
      card.style.display = isMe ? "" : "none";
      if (isMe) render();
    };

    dock.addEventListener("click", () => setTimeout(syncVisibility, 30));
    host.parentNode.insertBefore(card, host.nextSibling);
    setTimeout(syncVisibility, 300);
  }

  window.VitrinRank = { RANKS, UPGRADES, loadRank, addXp };
  document.addEventListener("DOMContentLoaded", mountRankCard);
})();
