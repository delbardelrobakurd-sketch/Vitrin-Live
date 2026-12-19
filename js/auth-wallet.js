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

  async function signInWithEmail(email) {
    const client = getClient();
    const clean = String(email || "").trim();
    if (!client || !client.auth) return { ok: false, message: "سرویس ورود آماده نیست." };
    if (!clean) return { ok: false, message: "ایمیل را وارد کنید." };
    try {
      const { error } = await client.auth.signInWithOtp({
        email: clean,
        options: { emailRedirectTo: location.origin }
      });
      if (error) return { ok: false, message: error.message };
      return { ok: true, message: "لینک ورود به ایمیل شما ارسال شد." };
    } catch (err) {
      return { ok: false, message: err.message || "خطا در ارسال لینک ورود." };
    }
  }

  async function signInWithPhone(phone) {
    const client = getClient();
    const e164 = normalizePhone(phone);
    if (!client || !client.auth) return { ok: false, message: "سرویس ورود آماده نیست." };
    if (!e164) return { ok: false, message: "شماره را با پیش‌شماره وارد کنید (مثلاً 0912... یا +98912...)." };
    try {
      const { error } = await client.auth.signInWithOtp({ phone: e164 });
      if (error) return { ok: false, message: error.message };
      return { ok: true, phone: e164, message: "کد تایید پیامکی ارسال شد." };
    } catch (err) {
      return { ok: false, message: err.message || "خطا در ارسال کد پیامکی." };
    }
  }

  async function verifyPhoneOtp(phone, token) {
    const client = getClient();
    const e164 = normalizePhone(phone);
    const code = String(token || "").trim();
    if (!client || !client.auth) return { ok: false, message: "سرویس ورود آماده نیست." };
    if (!e164 || !code) return { ok: false, message: "شماره و کد تایید را وارد کنید." };
    try {
      const { data, error } = await client.auth.verifyOtp({ phone: e164, token: code, type: "sms" });
      if (error) return { ok: false, message: error.message };
      await fetchCloudWallet();
      return { ok: true, user: data && data.user, message: "ورود با شماره با موفقیت انجام شد." };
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
        <strong>ورود به حساب (ایمیل یا شماره)</strong>
        <span id="vblAuthStatus" style="font-size:11px;color:#94a3b8;">مهمان</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <input id="vblAuthInput" type="text" placeholder="ایمیل یا شماره (مثلاً 0912... یا +98912...)" style="padding:10px;border-radius:10px;border:1px solid rgba(148,163,184,.3);background:#0b1120;color:#fff;" />
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button type="button" class="btn btn-primary" id="vblSendEmailBtn">ورود با ایمیل</button>
          <button type="button" class="btn" id="vblSendSmsBtn">کد پیامکی (SMS)</button>
        </div>
        <div id="vblOtpRow" style="display:none;grid-template-columns:1fr auto;gap:8px;">
          <input id="vblOtpInput" type="text" inputmode="numeric" placeholder="کد ۶ رقمی پیامک" style="padding:10px;border-radius:10px;border:1px solid rgba(251,191,36,.45);background:#0b1120;color:#fff;" />
          <button type="button" class="btn btn-primary" id="vblVerifySmsBtn">تایید کد</button>
        </div>
        <button type="button" class="btn" id="vblSignOutBtn" style="display:none;font-size:12px;">خروج از حساب</button>
      </div>
    `;

    const refreshAuthUI = async () => {
      const user = await getSessionUser();
      const st = document.getElementById("vblAuthStatus");
      const outBtn = document.getElementById("vblSignOutBtn");
      if (st) st.textContent = user ? (user.email || user.phone || "وارد شده") : "مهمان";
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

    let lastPhone = "";
    card.querySelector("#vblSendEmailBtn").onclick = async () => {
      const val = card.querySelector("#vblAuthInput").value;
      const res = await signInWithEmail(val);
      alert(res.message);
    };
    card.querySelector("#vblSendSmsBtn").onclick = async () => {
      const val = card.querySelector("#vblAuthInput").value;
      const res = await signInWithPhone(val);
      alert(res.message);
      if (res.ok) {
        lastPhone = res.phone || val;
        card.querySelector("#vblOtpRow").style.display = "grid";
      }
    };
    card.querySelector("#vblVerifySmsBtn").onclick = async () => {
      const code = card.querySelector("#vblOtpInput").value;
      const res = await verifyPhoneOtp(lastPhone, code);
      alert(res.message);
      if (res.ok) {
        card.querySelector("#vblOtpRow").style.display = "none";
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
    signInWithEmail,
    signInWithPhone,
    verifyPhoneOtp,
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
