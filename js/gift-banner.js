(function () {
  function ensureStyles() {
    if (document.getElementById("vitrinGiftBannerStyle")) return;
    const st = document.createElement("style");
    st.id = "vitrinGiftBannerStyle";
    st.textContent = `
      .vgb-toast{position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:200;background:linear-gradient(135deg,#0f172a,#1e1b4b);border:1px solid rgba(251,191,36,.65);color:#fef08a;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.45);display:flex;align-items:center;gap:8px;animation:vgbPop .35s ease}
      @keyframes vgbPop{from{opacity:0;transform:translate(-50%,-10px) scale(.95)}to{opacity:1;transform:translate(-50%,0) scale(1)}}
    `;
    document.head.appendChild(st);
  }

  function showGiftBanner(title, coins) {
    ensureStyles();
    const el = document.createElement("div");
    el.className = "vgb-toast";
    el.innerHTML = `<img src="./assets/ui/coin-token.svg" alt="" style="width:20px;height:20px;" /><span>هدیه «${title || "رز طلایی"}» (${coins || 50} سکه) ارسال شد</span>`;
    document.body.appendChild(el);
    setTimeout(() => { el.remove(); }, 2800);
  }

  window.VitrinGiftBanner = { show: showGiftBanner };
})();
