(function () {
  if (document.getElementById("vitrinBigoStageStyle")) return;

  const style = document.createElement("style");
  style.id = "vitrinBigoStageStyle";
  style.textContent = `
    /* رفع هم‌پوشانی متن در نوار PK و هدر اتاق */
    .pk-banner, .pk-status, [class*="pk-info"], [class*="pk-bar"] {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* گرید دو‌ستونه سرزنده شبیه فید لایو */
    .vbl-live-grid, .live-grid, [data-view="live"] .grid {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 10px !important;
    }

    /* بج‌های زنده و PK روی کارت‌ها */
    .vbl-live-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      background: rgba(9, 13, 22, 0.72);
      color: #fde047;
      border: 1px solid rgba(251, 191, 36, 0.45);
      backdrop-filter: blur(6px);
    }

    /* بنر شناور پایین فید (جلوگیری از تداخل با داک) */
    .vbl-floating-cta {
      position: fixed;
      left: 12px;
      right: 12px;
      bottom: 78px;
      z-index: 25;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 14px;
      border-radius: 999px;
      background: linear-gradient(90deg, #06b6d4, #22d3ee);
      color: #06101e;
      font-weight: 800;
      font-size: 12px;
      box-shadow: 0 10px 26px rgba(6, 182, 212, 0.42);
      pointer-events: auto;
    }

    /* آیکن وسط داک سه‌بعدی و برجسته هماهنگ با داک اصلی */
    #vblBottomDock .vbl-gala-3d,
    #vblBottomDock [data-view="gala"] {
      transform: translateY(-18px) scale(1.12) !important;
      background: linear-gradient(150deg, #fef08a 0%, #f59e0b 52%, #e11d48 100%) !important;
      color: #090d16 !important;
      box-shadow:
        0 12px 26px rgba(245, 158, 11, 0.55),
        0 5px 0 #7c2d12,
        inset 0 2px 4px rgba(255, 255, 255, 0.85) !important;
    }

    /* جلوگیری از صفحه سفید در خطای بارگذاری */
    .empty-state, .error-state {
      background: #0b1222 !important;
      color: #e2e8f0 !important;
      border-radius: 16px;
      padding: 20px;
    }
  `;
  document.head.appendChild(style);

  function decorateLiveCards() {
    document.querySelectorAll('[data-pk="true"], .pk-card, .live-card').forEach((card) => {
      if (card.querySelector(".vbl-live-badge")) return;
      const b = document.createElement("span");
      b.className = "vbl-live-badge";
      b.textContent = "PK LIVE";
      card.prepend(b);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    decorateLiveCards();
    const obs = new MutationObserver(decorateLiveCards);
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  });
})();
