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

  async function signInWithEmail(email) {
    const client = getClient();
    if (!client || !client.auth) return { ok: false, message: "سرویس ورود آماده نیست." };
    try {
      const { error } = await client.auth.signInWithOtp({
        email: String(email || "").trim(),
        options: { emailRedirectTo: location.origin }
      });
      if (error) return { ok: false, message: error.message };
      return { ok: true, message: "لینک ورود به ایمیل شما ارسال شد." };
    } catch (err) {
      return { ok: false, message: err.message || "خطا در ارسال لینک ورود." };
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

  window.VitrinAuthWallet = {
    getSessionUser,
    signInWithEmail,
    fetchCloudWallet,
    claimCloudWelcomeBonus,
    recordGiftTransaction
  };

  document.addEventListener("DOMContentLoaded", function () {
    fetchCloudWallet().then((w) => {
      if (!w) return;
      const el = document.getElementById("vwpCoins");
      if (el) el.textContent = w.coins;
    });
  });
})();
