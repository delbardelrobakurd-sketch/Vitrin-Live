(function () {
  function getClient() {
    return (window.VitrinDB && window.VitrinDB.client) || window.supabaseClient || null;
  }

  async function toggleFollow(targetUserId) {
    const client = getClient();
    if (!client || !client.auth || !targetUserId) return { ok: false, message: "ناموفق" };
    const { data: uData } = await client.auth.getUser();
    const uid = uData && uData.user && uData.user.id;
    if (!uid) return { ok: false, message: "ابتدا وارد حساب شوید." };
    if (uid === targetUserId) return { ok: false, message: "امکان دنبال کردن خودتان نیست." };

    const { data: existing } = await client
      .from("follows")
      .select("following_id")
      .eq("follower_id", uid)
      .eq("following_id", targetUserId)
      .maybeSingle();

    if (existing) {
      await client.from("follows").delete().eq("follower_id", uid).eq("following_id", targetUserId);
      return { ok: true, following: false, message: "دنبال نکردن انجام شد." };
    }
    await client.from("follows").insert([{ follower_id: uid, following_id: targetUserId }]);
    return { ok: true, following: true, message: "دنبال شد." };
  }

  async function requestPayout(coins, currencyTarget) {
    const amt = Number(coins || 0);
    if (amt < 10000) {
      return { ok: false, message: "حداقل سقف درخواست تسویه ۱۰٬۰۰۰ سکه خریداری‌شده است." };
    }
    const client = getClient();
    if (!client || !client.auth) return { ok: false, message: "سرویس آماده نیست." };
    const { data: uData } = await client.auth.getUser();
    const uid = uData && uData.user && uData.user.id;
    if (!uid) return { ok: false, message: "ابتدا وارد حساب شوید." };

    const { error } = await client.from("payout_requests").insert([{
      user_id: uid,
      coins_requested: amt,
      currency_target: currencyTarget || "USD"
    }]);
    if (error) return { ok: false, message: error.message };
    return { ok: true, message: "درخواست تسویه ثبت شد و پس از بررسی تسویه می‌شود." };
  }

  function mountPayoutCard() {
    const host = document.getElementById("vblOverlayHost");
    const dock = document.getElementById("vblBottomDock");
    if (!host || !dock || document.getElementById("vitrinPayoutCard")) return;

    const card = document.createElement("div");
    card.id = "vitrinPayoutCard";
    card.className = "vbl-panel";
    card.style.display = "none";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>تسویه حساب و گزارش</strong>
        <span style="font-size:11px;color:#94a3b8;">حداقل ۱۰٬۰۰۰ سکه</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr auto auto;gap:6px;">
        <input id="vblPayoutCoins" type="number" min="10000" step="1000" placeholder="مقدار سکه" style="padding:8px;border-radius:8px;background:#0b1120;color:#fff;border:1px solid rgba(148,163,184,.3);" />
        <select id="vblPayoutCur" style="padding:8px;border-radius:8px;background:#0b1120;color:#fff;border:1px solid rgba(148,163,184,.3);">
          <option value="USD">USD</option>
          <option value="FX">FX</option>
          <option value="IRR">IRR</option>
        </select>
        <button type="button" class="btn btn-primary" id="vblPayoutBtn" style="padding:8px 10px;font-size:12px;">ثبت</button>
      </div>
    `;

    const syncVisibility = () => {
      const activeDock = document.querySelector("#vblBottomDock button.active");
      const isMe = activeDock && activeDock.dataset.view === "me";
      card.style.display = isMe ? "" : "none";
    };

    dock.addEventListener("click", () => setTimeout(syncVisibility, 40));
    host.parentNode.insertBefore(card, host.nextSibling);

    card.querySelector("#vblPayoutBtn").onclick = async () => {
      const coins = card.querySelector("#vblPayoutCoins").value;
      const cur = card.querySelector("#vblPayoutCur").value;
      const res = await requestPayout(coins, cur);
      alert(res.message);
    };

    setTimeout(syncVisibility, 320);
  }

  window.VitrinSocial = { toggleFollow, requestPayout };
  document.addEventListener("DOMContentLoaded", mountPayoutCard);
})();
