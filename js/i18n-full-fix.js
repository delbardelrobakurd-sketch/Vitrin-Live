(function () {
  const RTL = new Set(["fa", "ku", "ar", "ur", "he"]);
  const DICT = {
    "کیف‌پول و پلن عضویت": { en: "Wallet & Membership Plan", ar: "المحفظة وخطة العضوية", ku: "جزدان و پلانی ئەندامێتی", es: "Billetera y plan", it: "Portafoglio e piano", tr: "Cüzdan ve plan", uk: "Гаманець і план", ru: "Кошелёк и план", ja: "ウォレットとプラン" },
    "پاداش خوش‌آمدگویی": { en: "Welcome Bonus", ar: "مكافأة الترحيب", ku: "دیاری بەخێرهاتن", es: "Bono bienvenida", it: "Bonus benvenuto", tr: "Hoş geldin bonusu", uk: "Бонус вітання", ru: "Бонус", ja: "ウェルカム" },
    "ارزی / ریالی": { en: "FX / IRR", ar: "عملات / ريال", ku: "دراو / ڕیاڵ" },
    "دلاری (USD)": { en: "USD", ar: "دولار (USD)", ku: "دۆلار (USD)" },
    "سکه": { en: "Coins", ar: "عملات", ku: "سکە", es: "Monedas", it: "Monete", tr: "Jeton", uk: "Монети", ru: "Монеты", ja: "コイン" },
    "رز سرخ": { en: "Red Rose", ar: "وردة حمراء", ku: "گوڵی سوور" },
    "ستاره صحنه": { en: "Stage Star", ar: "نجم المسرح", ku: "ئەستێرەی سەکۆ" },
    "تاج طلا": { en: "Golden Crown", ar: "تاج ذهبي", ku: "تاجی زێڕ" },
    "کاخ ویترین": { en: "Vitrin Palace", ar: "قصر فيترين", ku: "کۆشکی ڤیترین" },
    "ویترین زنده و فید موبایل": { en: "Live Vitrin & Mobile Feed", ar: "فيترين مباشر", ku: "ڤیترینی ڕاستەوخۆ" },
    "جستجو در ویترین...": { en: "Search Vitrin...", ar: "ابحث في فيترين...", ku: "گەڕان لە ڤیترین..." },
    "+ آگهی / پست": { en: "+ Ad / Post", ar: "+ إعلان / منشور", ku: "+ ڕیکلام / پۆست" },
    "همه": { en: "All", ar: "الكل", ku: "هەموو" },
    "زنده": { en: "Live", ar: "مباشر", ku: "ڕاستەوخۆ" },
    "فروشگاه": { en: "Shop", ar: "المتجر", ku: "فرۆشگا" },
    "خدمات": { en: "Services", ar: "الخدمات", ku: "خزمەتگوزاری" },
    "من": { en: "Me", ar: "أنا", ku: "من" },
    "چت": { en: "Chat", ar: "دردشة", ku: "چات" },
    "PK / روم": { en: "PK / Room", ar: "PK / غرفة", ku: "PK / ژوور" }
  };

  function detectLang(raw) {
    const s = String(raw || "").toLowerCase();
    if (s.includes("english") || s === "en" || s.startsWith("en-")) return "en";
    if (s.includes("کورد") || s.includes("سۆرانی") || s.startsWith("ku")) return "ku";
    if (s.includes("عرب") || s.startsWith("ar")) return "ar";
    if (s.includes("italiano") || s.startsWith("it")) return "it";
    if (s.includes("español") || s.startsWith("es")) return "es";
    if (s.includes("türkçe") || s.startsWith("tr")) return "tr";
    if (s.includes("україн") || s.startsWith("uk")) return "uk";
    if (s.includes("русск") || s.startsWith("ru")) return "ru";
    if (s.includes("日本語") || s.startsWith("ja")) return "ja";
    return "fa";
  }

  let observer = null;
  let applying = false;

  function applyLang(raw) {
    if (applying) return;
    applying = true;
    if (observer) observer.disconnect();
    try {
      const code = detectLang(raw);
      document.documentElement.lang = code;
      document.documentElement.dir = RTL.has(code) ? "rtl" : "ltr";

      const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const p = n.parentElement;
        if (!p || ["SCRIPT", "STYLE", "NOSCRIPT", "OPTION"].includes(p.tagName)) continue;
        if (n.__faOrig === undefined) n.__faOrig = n.nodeValue;
        const base = n.__faOrig;
        const trim = base.trim();
        if (code === "fa") {
          if (n.nodeValue !== base) n.nodeValue = base;
        } else if (DICT[trim] && DICT[trim][code]) {
          const next = base.replace(trim, DICT[trim][code]);
          if (n.nodeValue !== next) n.nodeValue = next;
        }
      }

      document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach((el) => {
        if (el.dataset.faPh === undefined) el.dataset.faPh = el.placeholder;
        const t = el.dataset.faPh.trim();
        el.placeholder = code === "fa" ? el.dataset.faPh : (DICT[t] && DICT[t][code]) || el.dataset.faPh;
      });
    } finally {
      applying = false;
      if (observer && document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const st = document.createElement("style");
    st.textContent = "body{padding-bottom:118px!important;}";
    document.head.appendChild(st);

    const langSelect = Array.from(document.querySelectorAll("select")).find((s) =>
      Array.from(s.options).some((o) => /english|italiano|español|türkçe|فارسی/i.test(o.textContent || ""))
    );

    const current = () => (langSelect ? (langSelect.selectedOptions[0]?.textContent || langSelect.value) : "fa");
    if (langSelect) {
      langSelect.addEventListener("change", () => applyLang(current()));
    }
    observer = new MutationObserver(() => applyLang(current()));
    applyLang(current());
  });
})();
