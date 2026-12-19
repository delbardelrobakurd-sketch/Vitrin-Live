(function () {
  const RTL = new Set(["fa", "ku", "ar", "ur", "he"]);
  const DICT = {
    "کیف‌پول و پلن عضویت": { en: "Wallet & Membership Plan", ar: "المحفظة وخطة العضوية", ku: "جزدان و پلانی ئەندامێتی" },
    "پاداش خوش‌آمدگویی": { en: "Welcome Bonus", ar: "مكافأة الترحيب", ku: "دیاری بەخێرهاتن" },
    "ارزی / ریالی": { en: "FX / IRR", ar: "عملات / ريال", ku: "دراو / ڕیاڵ" },
    "دلاری (USD)": { en: "USD", ar: "دولار (USD)", ku: "دۆلار (USD)" },
    "سکه": { en: "Coins", ar: "عملات", ku: "سکە" },
    "رز سرخ": { en: "Red Rose", ar: "وردة حمراء", ku: "گوڵی سوور" },
    "ستاره صحنه": { en: "Stage Star", ar: "نجم المسرح", ku: "ئەستێرەی سەکۆ" },
    "تاج طلا": { en: "Golden Crown", ar: "تاج ذهبي", ku: "تاجی زێڕ" },
    "کاخ ویترین": { en: "Vitrin Palace", ar: "قصر فيترين", ku: "کۆشکی ڤیترین" },
    "تسویه حساب و گزارش": { en: "Payouts & Reports", ar: "السحب والتقارير", ku: "راکشانی پارە و ڕاپۆرت" },
    "حداقل ۱۰٬۰۰۰ سکه": { en: "Min 10,000 coins", ar: "الحد الأدنى ١٠٬٠٠٠ عملة", ku: "کەمترین ١٠٬٠٠٠ سکە" },
    "مقدار سکه": { en: "Coin amount", ar: "عدد العملات", ku: "بڕی سکە" },
    "ثبت": { en: "Submit", ar: "إرسال", ku: "تۆمارکردن" },
    "سطح ۱ • تازه‌وارد": { en: "Level 1 • Newcomer", ar: "المستوى ١ • جديد", ku: "ئاستی ١ • تازەهاتوو" },
    "برای رسیدن به مقام بالاتر باید در اتاق‌ها فعالیت کنید یا آپشن‌های زیر را تهیه نمایید:": {
      en: "To level up, stay active in rooms or unlock the options below:",
      ar: "للترقية، شارك في الغرف أو فعّل الخيارات التالية:",
      ku: "بۆ بەرزبوونەوەی ئاست، لە ژوورەکان چالاک بە یان ئەمانە هەڵبژێرە:"
    },
    "قاب طلایی پروفایل (+300 XP)": { en: "Gold Profile Frame (+300 XP)", ar: "إطار ذهبي (+300 XP)", ku: "چوارچێوەی زێڕین (+300 XP)" },
    "نشان VIP ماهانه (+700 XP)": { en: "Monthly VIP Badge (+700 XP)", ar: "شارة VIP شهرية (+700 XP)", ku: "نیشانی VIP مانگانە (+700 XP)" },
    "ورود ویژه به روم (+1500 XP)": { en: "VIP Room Entry (+1500 XP)", ar: "دخول خاص للغرفة (+1500 XP)", ku: "چوونەژوورەوەی تایبەت (+1500 XP)" },
    "ثبت‌نام و ورود (جیمیل + شماره یا گوگل)": { en: "Sign Up / Sign In (Gmail + Phone or Google)", ar: "التسجيل والدخول (جيميل + رقم أو جوجل)", ku: "تۆماربوون و چوونەژوورەوە" },
    "ادامه با حساب گوگل (Google)": { en: "Continue with Google", ar: "المتابعة عبر Google", ku: "بەردەوامبوون بە Google" },
    "جیمیل یا ایمیل (الزامی)": { en: "Gmail or Email (Required)", ar: "جيميل أو بريد (مطلوب)", ku: "جیمەیڵ یان ئیمەیڵ (پێویستە)" },
    "ارسال کد/لینک تایید به جیمیل": { en: "Send Verification Code/Link to Gmail", ar: "إرسال رمز التحقق إلى Gmail", ku: "ناردنی کۆدی دڵنیاکردنەوە" },
    "کد تایید ارسال‌شده به جیمیل": { en: "Verification code sent to Gmail", ar: "رمز التحقق المرسل", ku: "کۆدی دڵنیاکردنەوە" },
    "تایید کد": { en: "Verify", ar: "تأكيد", ku: "دڵنیاکردنەوە" },
    "مهمان": { en: "Guest", ar: "ضيف", ku: "میوان" },
    "حساب مهمان Vitrin": { en: "Vitrin Guest Account", ar: "حساب ضيف Vitrin", ku: "هەژماری میوانی Vitrin" },
    "موجودی سکه:": { en: "Coins balance:", ar: "رصيد العملات:", ku: "باڵانسی سکە:" },
    "پیام‌ها و اتاق‌های اخیر": { en: "Recent Chats & Rooms", ar: "الرسائل والغرف الأخيرة", ku: "نامە و ژوورە نوێیەکان" },
    "پشتیبانی ویترین": { en: "Vitrin Support", ar: "دعم فيترين", ku: "پشتگیری ڤیترین" },
    "اتاق PK شبانه": { en: "Night PK Room", ar: "غرفة PK الليلية", ku: "ژووری PK شەوانە" },
    "باشگاه هدایا": { en: "Gifts Club", ar: "نادي الهدايا", ku: "یانەی دیارییەکان" },
    "آنلاین": { en: "Online", ar: "متصل", ku: "سەرهێڵ" },
    "فعال": { en: "Active", ar: "نشط", ku: "چالاک" },
    "1 جدید": { en: "1 new", ar: "١ جديد", ku: "١ نوێ" },
    "+ آگهی / پست": { en: "+ Ad / Post", ar: "+ إعلان / منشور", ku: "+ ڕیکلام / پۆست" },
    "ویترین زنده و فید موبایل": { en: "Live Vitrin & Mobile Feed", ar: "فيترين مباشر", ku: "ڤیترینی ڕاستەوخۆ" },
    "جستجو در ویترین...": { en: "Search Vitrin...", ar: "ابحث في فيترين...", ku: "گەڕان لە ڤیترین..." },
    "همه": { en: "All", ar: "الكل", ku: "هەموو" },
    "زنده": { en: "Live", ar: "مباشر", ku: "ڕاستەوخۆ" },
    "فروشگاه": { en: "Shop", ar: "المتجر", ku: "فرۆشگا" },
    "خدمات": { en: "Services", ar: "الخدمات", ku: "خزمەتگوزاری" },
    "گزارش تخلف یا مشکل فنی": { en: "Report Abuse or Bug", ar: "إبلاغ عن مخالفة", ku: "ڕاپۆرتی کێشە" },
    "قوانین، امنیت و حریم خصوصی": { en: "Terms, Security & Privacy", ar: "الشروط والخصوصية", ku: "یاسا و تایبەتمەندی" },
    "من": { en: "Me", ar: "أنا", ku: "من" },
    "چت": { en: "Chat", ar: "دردشة", ku: "چات" },
    "PK / روم": { en: "PK / Room", ar: "PK / غرفة", ku: "PK / ژوور" }
  };

  function normLang(val) {
    if (!val) return "fa";
    const s = String(val).toLowerCase();
    if (s.startsWith("en")) return "en";
    if (s.startsWith("ku") || s.includes("سۆرانی") || s.includes("کوردی")) return "ku";
    if (s.startsWith("ar")) return "ar";
    return "fa";
  }

  function mapText(txt, lang) {
    if (!txt || lang === "fa") return txt;
    const t = txt.trim();
    if (DICT[t] && DICT[t][lang]) return txt.replace(t, DICT[t][lang]);
    if (t.startsWith("موجودی سکه:")) {
      const rest = t.replace("موجودی سکه:", "").trim();
      const head = lang === "ku" ? "باڵانسی سکە:" : lang === "ar" ? "رصيد العملات:" : "Coins balance:";
      return `${head} ${rest}`;
    }
    return txt;
  }

  let busy = false;
  function run(lang) {
    if (busy) return;
    busy = true;
    try {
      const code = normLang(lang || document.documentElement.lang || "fa");
      document.documentElement.lang = code;
      document.documentElement.dir = RTL.has(code) ? "rtl" : "ltr";

      const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const p = node.parentElement;
        if (!p || ["SCRIPT", "STYLE", "NOSCRIPT", "OPTION"].includes(p.tagName)) continue;
        if (node.__origFa === undefined) node.__origFa = node.nodeValue;
        const target = code === "fa" ? node.__origFa : mapText(node.__origFa, code);
        if (target !== node.nodeValue) node.nodeValue = target;
      }

      document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach((el) => {
        if (el.dataset.origFaPh === undefined) el.dataset.origFaPh = el.placeholder;
        el.placeholder = code === "fa" ? el.dataset.origFaPh : mapText(el.dataset.origFaPh, code);
      });
    } finally {
      setTimeout(() => { busy = false; }, 70);
    }
  }

  function ensureLayoutStyle() {
    if (document.getElementById("vitrinLayoutFixV3")) return;
    const style = document.createElement("style");
    style.id = "vitrinLayoutFixV3";
    style.textContent = `
      body { padding-bottom: 112px !important; }
      header img, .vitrin-logo, .brand-logo, #vitrinHeaderLogo {
        content: url("./assets/icons/vitrin-logo-1.svg?v=20261220-v3") !important;
      }
    `;
    document.head.appendChild(style);
  }

  document.addEventListener("DOMContentLoaded", () => {
    ensureLayoutStyle();
    const selects = Array.from(document.querySelectorAll("select")).filter((s) =>
      Array.from(s.options).some((o) => /english|فارسی|کوردی|سۆرانی|عربی/i.test(o.textContent || ""))
    );
    selects.forEach((sel) => {
      sel.addEventListener("change", () => run(sel.value));
    });
    const activeSel = selects[0];
    run(activeSel ? activeSel.value : "fa");
    const obs = new MutationObserver(() => run(activeSel ? activeSel.value : document.documentElement.lang));
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  });
})();
