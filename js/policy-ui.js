(function () {
  function injectPolicyStyles() {
    if (document.getElementById("vitrinPolicyStyles")) return;
    const st = document.createElement("style");
    st.id = "vitrinPolicyStyles";
    st.textContent = `
      .vwp-card{margin:12px 0;background:#0f172a;border:1px solid rgba(251,191,36,.28);border-radius:18px;padding:14px;color:#f8fafc;background-image:radial-gradient(circle at top right,rgba(245,158,11,.12),transparent 55%)}
      .vwp-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
      .vwp-box{background:#162033;border:1px solid rgba(148,163,184,.18);border-radius:12px;padding:10px;text-align:center}
      .vwp-gifts{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px}
      .vwp-gift{background:#111827;border:1px solid rgba(251,191,36,.22);border-radius:12px;padding:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px}
      .vwp-note{font-size:12px;color:#94a3b8;line-height:1.7;margin-top:8px}
    `;
    document.head.appendChild(st);
  }

  function renderWalletAndPolicy(container) {
    if (!container || !window.VitrinWallet) return;
    injectPolicyStyles();
    const w = window.VitrinWallet.loadWallet();
    const wrap = document.createElement("div");
    wrap.className = "vwp-card";
    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <img src="./assets/ui/coin-token.svg" alt="سکه" style="width:28px;height:28px;" />
          <strong>کیف‌پول و پلن عضویت</strong>
        </div>
        <button type="button" class="btn btn-primary" id="vwpWelcomeBtn" style="padding:6px 10px;font-size:12px;">پاداش خوش‌آمدگویی</button>
      </div>
      <div class="vwp-grid3">
        <div class="vwp-box"><div style="font-size:11px;color:#94a3b8;">سکه</div><strong id="vwpCoins">${w.coins}</strong></div>
        <div class="vwp-box"><div style="font-size:11px;color:#94a3b8;">دلاری (USD)</div><strong>$${w.usd}</strong></div>
        <div class="vwp-box"><div style="font-size:11px;color:#94a3b8;">ارزی / ریالی</div><strong>${w.fx} / ${w.irr.toLocaleString("en-US")}</strong></div>
      </div>
      <div class="vwp-gifts">
        ${window.VitrinWallet.CATALOG.map((g) => `
          <div class="vwp-gift">
            <span>${g.title}</span>
            <button type="button" class="btn vwp-buy-gift" data-coins="${g.coins}" data-title="${g.title}" style="padding:4px 8px;font-size:11px;">${g.coins} سکه</button>
          </div>`).join("")}
      </div>
      <div class="vwp-note">
        <img src="./assets/ui/shield-safe.svg" alt="امنیت" style="width:16px;height:16px;vertical-align:middle;margin-left:4px;" />
        <strong>قوانین و امنیت:</strong> ثبت‌نام رایگان است؛ سکه‌های پاداش فقط برای تعامل درون اتاق‌ها کاربرد دارند. ارسال محتوای خلاف قوانین، کلاهبرداری یا مزاحمت منجر به محدودسازی حساب می‌شود.
      </div>
    `;
    container.appendChild(wrap);

    const welcomeBtn = wrap.querySelector("#vwpWelcomeBtn");
    if (welcomeBtn) {
      welcomeBtn.onclick = () => {
        const res = window.VitrinWallet.claimWelcomeBonus();
        alert(res.message);
        const el = wrap.querySelector("#vwpCoins");
        if (el) el.textContent = res.wallet.coins;
      };
    }

    wrap.querySelectorAll(".vwp-buy-gift").forEach((btn) => {
      btn.onclick = () => {
        const cost = Number(btn.dataset.coins || 10);
        const res = window.VitrinWallet.spendCoins(cost);
        if (!res.ok) return alert(res.reason);
        const el = wrap.querySelector("#vwpCoins");
        if (el) el.textContent = res.wallet.coins;
        alert(`هدیه «${btn.dataset.title}» ثبت شد.`);
      };
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const host = document.getElementById("vblOverlayHost") || document.querySelector("main") || document.body;
    const footerSlot = document.createElement("div");
    footerSlot.id = "vitrinPolicySlot";
    host.appendChild(footerSlot);
    renderWalletAndPolicy(footerSlot);
  });
})();
