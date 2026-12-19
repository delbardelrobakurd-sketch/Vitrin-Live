(function () {
  const WALLET_KEY = "vitrin_wallet_v1";
  const BONUS_KEY = "vitrin_welcome_claimed_v1";

  const CATALOG = [
    { id: "rose", title: "رز سرخ", coins: 10, usd: 0.2 },
    { id: "star", title: "ستاره صحنه", coins: 50, usd: 1.0 },
    { id: "crown", title: "تاج طلا", coins: 250, usd: 5.0 },
    { id: "palace", title: "کاخ ویترین", coins: 1000, usd: 20.0 }
  ];

  const RATES = {
    usdToIrr: 900000, // نرخ مرجع قابل تنظیم در تنظیمات
    usdToFx: 0.92     // معادل ارزی مرجع
  };

  function defaultWallet() {
    return {
      coins: 0,
      bonusCoins: 0,
      usd: 0,
      fx: 0,
      irr: 0,
      currency: "IRR",
      updatedAt: new Date().toISOString()
    };
  }

  function loadWallet() {
    try {
      return Object.assign(defaultWallet(), JSON.parse(localStorage.getItem(WALLET_KEY) || "{}"));
    } catch (_) {
      return defaultWallet();
    }
  }

  function saveWallet(w) {
    w.updatedAt = new Date().toISOString();
    try { localStorage.setItem(WALLET_KEY, JSON.stringify(w)); } catch (_) {}
    return w;
  }

  function claimWelcomeBonus() {
    const w = loadWallet();
    try {
      if (localStorage.getItem(BONUS_KEY) === "1") {
        return { claimed: false, wallet: w, message: "پاداش خوش‌آمدگویی قبلاً ثبت شده است." };
      }
      w.bonusCoins += 100;
      w.coins += 100;
      localStorage.setItem(BONUS_KEY, "1");
      saveWallet(w);
      return { claimed: true, wallet: w, message: "۱۰۰ سکه خوش‌آمدگویی به کیف‌پول شما اضافه شد." };
    } catch (_) {
      return { claimed: false, wallet: w, message: "امکان ثبت پاداش در این نشست وجود نداشت." };
    }
  }

  function topUp(amount, currency) {
    const amt = Math.max(0, Number(amount || 0));
    const w = loadWallet();
    const cur = (currency || w.currency || "IRR").toUpperCase();
    w.currency = cur;

    if (cur === "USD") {
      w.usd += amt;
      w.fx += Number((amt * RATES.usdToFx).toFixed(2));
      w.irr += Math.round(amt * RATES.usdToIrr);
      w.coins += Math.round(amt * 50);
    } else if (cur === "FX") {
      const usdEq = amt / RATES.usdToFx;
      w.fx += amt;
      w.usd += Number(usdEq.toFixed(2));
      w.irr += Math.round(usdEq * RATES.usdToIrr);
      w.coins += Math.round(usdEq * 50);
    } else {
      const usdEq = amt / RATES.usdToIrr;
      w.irr += amt;
      w.usd += Number(usdEq.toFixed(2));
      w.fx += Number((usdEq * RATES.usdToFx).toFixed(2));
      w.coins += Math.round(usdEq * 50);
    }
    return saveWallet(w);
  }

  function spendCoins(coinsNeeded) {
    const need = Math.max(1, Number(coinsNeeded || 0));
    const w = loadWallet();
    if (w.coins < need) return { ok: false, wallet: w, reason: "موجودی سکه کافی نیست." };
    w.coins -= need;
    saveWallet(w);
    return { ok: true, wallet: w };
  }

  window.VitrinWallet = {
    CATALOG,
    RATES,
    loadWallet,
    saveWallet,
    claimWelcomeBonus,
    topUp,
    spendCoins
  };
})();
