(function () {
  function getClient() {
    return (window.VitrinDB && window.VitrinDB.client) || window.supabaseClient || null;
  }

  async function getSessionUser() {
    const client = getClient();
    if (!client || !client.auth || typeof client.auth.getUser !== "function") return null;
    try {
      const { data } = await client.auth.getUser();
      return (data && data.user) || null;
    } catch (_) {
      return null;
    }
  }

  function normalizePhone(phone) {
    const raw = String(phone || "").trim().replace(/\s+/g, "");
    if (!raw) return "";
    if (raw.startsWith("+")) return raw;
    if (raw.startsWith("00")) return "+" + raw.slice(2);
    if (raw.startsWith("09") && raw.length === 11) return "+98" + raw.slice(1);
    return raw;
  }

  function isValidPhone(phone) {
    const p = normalizePhone(phone);
    return /^\+?[0-9]{10,15}$/.test(p);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
  }

  async function signInWithEmailAndPhone(email, phone) {
    const client = getClient();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPhone = normalizePhone(phone);

    if (!isValidEmail(cleanEmail)) {
      return { ok: false, message: "وارد کردن ایمیل معتبر (مثل جیمیل) الزامی است." };
    }
    if (!isValidPhone(cleanPhone)) {
      return { ok: false, message: "وارد کردن شماره موبایل معتبر الزامی است." };
    }
    if (!client || !client.auth) {
      return { ok: false, message: "سرویس ورود آماده نیست." };
    }

    try {
      const { error } = await client.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          emailRedirectTo: location.origin,
          data: { phone: cleanPhone }
        }
      });
      if (error) return { ok: false, message: error.message };
      try { localStorage.setItem("vitrin_pending_phone", cleanPhone); } catch (_) {}
      return { ok: true, message: "کد یا لینک تایید به جیمیل شما ارسال شد (بدون هزینه پیامک)." };
    } catch (err) {
      return { ok: false, message: err.message || "خطا در ارسال تاییدیه ایمیل." };
    }
  }

  async function verifyEmailOtp(email, token) {
    const client = getClient();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const code = String(token || "").trim();
    if (!isValidEmail(cleanEmail) || !code) {
      return { ok: false, message: "ایمیل و کد تایید جیمیل را وارد کنید." };
    }
    if (!client || !client.auth) return { ok: false, message: "سرویس ورود آماده نیست." };

    try {
      const { data, error } = await client.auth.verifyOtp({
        email: cleanEmail,
        token: code,
        type: "email"
      });
      if (error) return { ok: false, message: error.message };

      const user = data && data.user;
      const savedPhone = (() => {
        try { return localStorage.getItem("vitrin_pending_phone") || ""; } catch (_) { return ""; }
      })();

      if (user && savedPhone && typeof client.from === "function") {
        await client
          .from("profiles")
          .upsert({ id: user.id, display_name: cleanEmail.split("@")[0] }, { onConflict: "id" })
          .catch(() => {});
      }

      await fetchCloudWallet();
      return { ok: true, user, message: "ثبت‌نام و احراز هویت با جیمیل تایید شد." };
    } catch (err) {
      return { ok: false, message: err.message || "کد تایید نامعتبر است." };
    }
  }

  async function signOut() {
    const client = getClient();
    if (!client || !client.auth || typeof client.auth.signOut !== "function") return { ok: false };
    try {
      await client.auth.signOut();
      return { ok: true, message: "از حساب خارج شدید." };
    } catch (_) {
      return { ok: false, message: "خطا در خروج." };
    }
  }

  async function fetchCloudWallet() {
    const client = getClient();
    const user = await getSessionUser();
    if (!client || !user) return null;
    try {
      const { data, error } = await client
        .from("wallets")
        .select("coins,bonus_coins,usd_balance,fx_balance,irr_balance,welcome_claimed")
        .eq("user_id", user.id)
        .maybeSingle();
      if (error || !data) return null;
      const mapped = {
        coins: Number(data.coins || 0),
        bonusCoins: Number(data.bonus_coins || 0),
        usd: Number(data.usd_balance || 0),
        fx: Number(data.fx_balance || 0),
        irr: Number(data.irr_balance || 0),
        currency: "IRR",
        welcomeClaimed: Boolean(data.welcome_claimed)
      };
      if (window.VitrinWallet && typeof window.VitrinWallet.saveWallet === "function") {
        window.VitrinWallet.saveWallet(mapped);
      }
      return mapped;
    } catch (_) {
      return null;
    }
  }

  async function claimCloudWelcomeBonus() {
    const client = getClient();
    if (!client || typeof client.rpc !== "function") {
      return window.VitrinWallet ? window.VitrinWallet.claimWelcomeBonus() : { claimed: false, message: "ناموفق" };
    }
    try {
      const { data, error } = await client.rpc("claim_welcome_bonus");
      if (error) return { claimed: false, message: error.message };
      await fetchCloudWallet();
      return { claimed: Boolean(data && data.ok), message: (data && data.message) || "انجام شد." };
    } catch (_) {
      return { claimed: false, message: "خطا در ارتباط با سرور." };
    }
  }

  async function recordGiftTransaction(postId, giftTitle, coinsSpent, pkSide) {
    const client = getClient();
    const user = await getSessionUser();
    if (!client || !user) return null;
    try {
      const { data, error } = await client
        .from("gift_transactions")
        .insert([{
          sender_id: user.id,
          post_id: String(postId || "live-demo-1"),
          gift_title: String(giftTitle || "رز سرخ"),
          coins_spent: Math.max(1, Number(coinsSpent || 10)),
          pk_side: pkSide === "right" ? "right" : (pkSide === "left" ? "left" : null)
        }])
        .select()
        .single();
      if (error) return null;
      return data;
    } catch (_) {
      return null;
    }
  }

  function mountAuthCard() {
    const host = document.getElementById("vblOverlayHost");
    if (!host || document.getElementById("vitrinAuthCard")) return;
    const dock = document.getElementById("vblBottomDock");
    if (!dock) return;

    const card = document.createElement("div");
    card.id = "vitrinAuthCard";
    card.className = "vbl-panel";
    card.style.display = "none";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>ثبت‌نام و ورود (شماره + جیمیل الزامی)</strong>
        <span id="vblAuthStatus" style="font-size:11px;color:#94a3b8;">مهمان</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <input id="vblEmailInput" type="email" required placeholder="جیمیل یا ایمیل (الزامی)" style="padding:10px;border-radius:10px;border:1px solid rgba(148,163,184,.3);background:#0b1120;color:#fff;" />
        <input id="vblPhoneInput" type="tel" required placeholder="شماره موبایل (الزامی: 0912... یا +98912...)" style="padding:10px;border-radius:10px;border:1px solid rgba(148,163,184,.3);background:#0b1120;color:#fff;" />
        <button type="button" class="btn btn-primary" id="vblSendEmailOtpBtn">ارسال کد/لینک تایید به جیمیل</button>
        <div id="vblEmailOtpRow" style="display:grid;grid-template-columns:1fr auto;gap:8px;">
          <input id="vblEmailOtpInput" type="text" inputmode="numeric" placeholder="کد تایید ارسال‌شده به جیمیل" style="padding:10px;border-radius:10px;border:1px solid rgba(251,191,36,.45);background:#0b1120;color:#fff;" />
          <button type="button" class="btn btn-primary" id="vblVerifyEmailOtpBtn">تایید کد</button>
        </div>
        <button type="button" class="btn" id="vblSignOutBtn" style="display:none;font-size:12px;">خروج از حساب</button>
      </div>
    `;

    const refreshAuthUI = async () => {
      const user = await getSessionUser();
      const st = document.getElementById("vblAuthStatus");
      const outBtn = document.getElementById("vblSignOutBtn");
      if (st) st.textContent = user ? (user.email || "وارد شده") : "مهمان";
      if (outBtn) outBtn.style.display = user ? "" : "none";
    };

    const syncVisibility = () => {
      const activeDock = document.querySelector("#vblBottomDock button.active");
      const isMe = activeDock && activeDock.dataset.view === "me";
      card.style.display = isMe ? "" : "none";
      if (isMe) refreshAuthUI();
    };

    dock.addEventListener("click", () => setTimeout(syncVisibility, 30));
    host.parentNode.insertBefore(card, host.nextSibling);

    card.querySelector("#vblSendEmailOtpBtn").onclick = async () => {
      const email = card.querySelector("#vblEmailInput").value;
      const phone = card.querySelector("#vblPhoneInput").value;
      const res = await signInWithEmailAndPhone(email, phone);
      alert(res.message);
    };

    card.querySelector("#vblVerifyEmailOtpBtn").onclick = async () => {
      const email = card.querySelector("#vblEmailInput").value;
      const code = card.querySelector("#vblEmailOtpInput").value;
      const res = await verifyEmailOtp(email, code);
      alert(res.message);
      if (res.ok) {
        await refreshAuthUI();
        const w = await fetchCloudWallet();
        const el = document.getElementById("vwpCoins");
        if (w && el) el.textContent = w.coins;
      }
    };

    card.querySelector("#vblSignOutBtn").onclick = async () => {
      const res = await signOut();
      alert(res.message);
      await refreshAuthUI();
    };

    setTimeout(syncVisibility, 250);
  }

  window.VitrinAuthWallet = {
    getSessionUser,
    signInWithEmailAndPhone,
    verifyEmailOtp,
    signOut,
    fetchCloudWallet,
    claimCloudWelcomeBonus,
    recordGiftTransaction
  };

  document.addEventListener("DOMContentLoaded", function () {
    mountAuthCard();
    fetchCloudWallet().then((w) => {
      if (!w) return;
      const el = document.getElementById("vwpCoins");
      if (el) el.textContent = w.coins;
    });
  });
})();
