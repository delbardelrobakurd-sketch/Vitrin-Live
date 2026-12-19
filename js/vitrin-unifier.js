(function () {
  function syncAllBalances() {
    try {
      const raw = localStorage.getItem("vitrin_wallet_v1");
      if (!raw) return;
      const w = JSON.parse(raw);
      const el = document.getElementById("vwpCoins");
      if (el && typeof w.coins === "number") el.textContent = w.coins;
    } catch (_) {}
  }

  function mountReportButton() {
    if (document.getElementById("vitrinReportBar")) return;
    const legalLink = document.querySelector('a[href*="legal.html"]');
    const host = (legalLink && legalLink.parentElement) || document.body;
    const bar = document.createElement("div");
    bar.id = "vitrinReportBar";
    bar.style.cssText = "text-align:center;padding:6px 12px 14px;font-size:12px;";
    bar.innerHTML = `<button type="button" id="vblReportBtn" class="btn" style="padding:6px 12px;font-size:11px;">گزارش تخلف یا مشکل فنی</button>`;
    host.insertBefore(bar, legalLink || null);

    bar.querySelector("#vblReportBtn").onclick = async () => {
      const reason = prompt("علت گزارش (اسپم، محتوای نامناسب، خطای کیف‌پول یا باگ) را بنویسید:");
      if (!reason || !reason.trim()) return;
      const client = (window.VitrinDB && window.VitrinDB.client) || window.supabaseClient || null;
      const user = window.VitrinAuthWallet ? await window.VitrinAuthWallet.getSessionUser() : null;
      try {
        const logs = JSON.parse(localStorage.getItem("vitrin_reports_v1") || "[]");
        logs.unshift({ reason: reason.trim(), at: new Date().toISOString() });
        localStorage.setItem("vitrin_reports_v1", JSON.stringify(logs.slice(0, 30)));
      } catch (_) {}
      if (client && typeof client.from === "function") {
        await client.from("room_messages").insert([{
          post_id: "system-reports",
          sender_name: (user && user.email) || "guest",
          body: reason.trim(),
          gift_label: "REPORT"
        }]).catch(() => {});
      }
      alert("گزارش شما ثبت شد.");
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountReportButton();
    syncAllBalances();
    setInterval(syncAllBalances, 1500);
  });
})();
