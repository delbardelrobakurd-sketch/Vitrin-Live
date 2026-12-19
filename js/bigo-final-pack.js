(function () {
  if (document.getElementById("vitrinBigoFinalStyle")) return;

  const style = document.createElement("style");
  style.id = "vitrinBigoFinalStyle";
  style.textContent = `
    /* کارت‌های ویژه داخل فید (Rising Stars / Heat List) */
    .vbl-promo-tile {
      border-radius: 14px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 168px;
      background: linear-gradient(145deg, rgba(34, 211, 238, 0.22), rgba(251, 191, 36, 0.16));
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
    }

    /* بج شمارش روی تب Chats در نوار پایین */
    #vblBottomDock [data-view="chats"],
    #vblBottomDock .vbl-chat-tab {
      position: relative;
    }
    .vbl-badge-dot {
      position: absolute;
      top: 2px;
      inset-inline-end: 10px;
      min-width: 17px;
      height: 17px;
      padding: 0 4px;
      border-radius: 999px;
      background: #f43f5e;
      color: #fff;
      font-size: 10px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(244, 63, 94, 0.5);
    }

    /* بج Explorer در منوی Me */
    .vbl-explorer-pill {
      display: inline-flex;
      align-items: center;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      background: linear-gradient(90deg, #14b8a6, #22d3ee);
      color: #06101e;
    }

    /* کپسول فیلتر Realmatch */
    .vbl-filter-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      background: #22d3ee;
      color: #06101e;
      font-weight: 800;
      font-size: 12px;
      box-shadow: 0 6px 18px rgba(34, 211, 238, 0.35);
    }

    /* جلوگیری از روی هم افتادن عنوان و بج روی تصاویر فید */
    .live-card img, .vbl-live-grid img {
      display: block;
      width: 100%;
      object-fit: cover;
    }
    .live-card .overlay-title, .vbl-card-caption {
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85);
    }
  `;
  document.head.appendChild(style);

  function addDockChatBadge() {
    const dock = document.getElementById("vblBottomDock");
    if (!dock) return;
    const chatBtn = Array.from(dock.querySelectorAll("button,a")).find((el) =>
      /chat|چت/i.test((el.dataset.view || "") + " " + (el.textContent || ""))
    );
    if (chatBtn && !chatBtn.querySelector(".vbl-badge-dot")) {
      const dot = document.createElement("span");
      dot.className = "vbl-badge-dot";
      dot.textContent = "1";
      chatBtn.appendChild(dot);
    }
  }

  function enhanceLoginCard() {
    const authCard = document.getElementById("vitrinAuthCard");
    if (!authCard || authCard.dataset.bigoStyled) return;
    authCard.dataset.bigoStyled = "1";
    const googleBtn = authCard.querySelector("#vblGoogleBtn");
    if (googleBtn) {
      googleBtn.style.background = "linear-gradient(135deg, rgba(34,211,238,.18), rgba(251,191,36,.18))";
      googleBtn.style.fontWeight = "800";
    }
  }

  function addFullI18nPhrases() {
    if (!window.VitrinI18n || typeof window.VitrinI18n.applyLocaleToDOM !== "function") return;
    const lang = window.VitrinI18n.getLang ? window.VitrinI18n.getLang() : "fa";
    window.VitrinI18n.applyLocaleToDOM(lang);
  }

  document.addEventListener("DOMContentLoaded", function () {
    addDockChatBadge();
    enhanceLoginCard();
    addFullI18nPhrases();
    const obs = new MutationObserver(() => {
      addDockChatBadge();
      enhanceLoginCard();
    });
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  });
})();
