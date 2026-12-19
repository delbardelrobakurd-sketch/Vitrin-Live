(function () {
  const RTL = new Set(["fa", "ku", "ar", "ur", "he"]);
  const MAP = {
    "حساب مهمان Vitrin": { ku: "هەژماری میوانی Vitrin", ar: "حساب ضيف Vitrin", en: "Vitrin Guest Account", fr: "Compte invité Vitrin", de: "Vitrin Gastkonto", ru: "Гостевой аккаунт Vitrin", uk: "Гостьовий акаунт Vitrin" },
    "مهمان": { ku: "میوان", ar: "ضيف", en: "Guest", fr: "Invité", de: "Gast", ru: "Гость", uk: "Гість" },
    "موجودی سکه:": { ku: "باڵانسی سکە:", ar: "الرصيد:", en: "Coins:", fr: "Pièces:", de: "Münzen:", ru: "Монеты:", uk: "Монети:" },
    "تسویه حساب و گزارش": { ku: "راکشانی پارە و ڕاپۆرت", ar: "السحب والتقارير", en: "Payouts & Reports", fr: "Retraits et rapports", de: "Auszahlung & Berichte", ru: "Вывод и отчёты", uk: "Виплати та звіти" },
    "حداقل ۱۰٬۰۰۰ سکه": { ku: "کەمترین ١٠٬٠٠٠ سکە", ar: "الحد الأدنى ١٠٬٠٠٠ عملة", en: "Min 10,000 coins", fr: "Min. 10 000 pièces", de: "Min. 10.000 Münzen", ru: "Мин. 10 000 монет", uk: "Мін. 10 000 монет" },
    "مقدار سکه": { ku: "بڕی سکە", ar: "عدد العملات", en: "Coin amount", fr: "Montant", de: "Münzbetrag", ru: "Сумма монет", uk: "Сума монет" },
    "ثبت": { ku: "تۆمارکردن", ar: "إرسال", en: "Submit", fr: "Envoyer", de: "Senden", ru: "Отправить", uk: "Надіслати" },
    "تازه‌وارد": { ku: "تازه هاتوو", ar: "مبتدئ", en: "Newcomer", fr: "Nouveau", de: "Neuling", ru: "Новичок", uk: "Новачок" },
    "کیف‌پول و پلن عضویت": { ku: "جزدان و پلانی ئەندامێتی", ar: "المحفظة وخطة العضوية", en: "Wallet & Plan", fr: "Portefeuille", de: "Wallet", ru: "Кошелёк", uk: "Гаманець" },
    "پاداش خوش‌آمدگویی": { ku: "دیاری بەخێرهاتن", ar: "مكافأة الترحيب", en: "Welcome Bonus", fr: "Bonus", de: "Bonus", ru: "Бонус", uk: "Бонус" },
    "+ آگهی / پست": { ku: "+ ڕیکلام / پۆست", ar: "+ إعلان / منشور", en: "+ Ad / Post", fr: "+ Annonce", de: "+ Anzeige", ru: "+ Пост", uk: "+ Пост" },
    "جستجو در ویترین...": { ku: "گەڕان لە ڤیترین...", ar: "ابحث في فيترين...", en: "Search Vitrin...", fr: "Rechercher...", de: "Suchen...", ru: "Поиск...", uk: "Пошук..." },
    "همه": { ku: "هەموو", ar: "الكل", en: "All", fr: "Tout", de: "Alle", ru: "Все", uk: "Усе" },
    "زنده": { ku: "ڕاستەوخۆ", ar: "مباشر", en: "Live", fr: "Direct", de: "Live", ru: "Эфир", uk: "Ефір" },
    "فروشگاه": { ku: "فرۆشگا", ar: "المتجر", en: "Shop", fr: "Boutique", de: "Shop", ru: "Магазин", uk: "Магазин" },
    "خدمات": { ku: "خزمەتگوزاری", ar: "الخدمات", en: "Services", fr: "Services", de: "Dienste", ru: "Услуги", uk: "Послуги" },
    "چالش PK زنده": { ku: "چالاکی PK ڕاستەوخۆ", ar: "تحدي PK مباشر", en: "Live PK Battle", fr: "Duel PK", de: "PK-Duell", ru: "PK-битва", uk: "PK-битва" },
    "میزبان ۱": { ku: "میواندار ١", ar: "المضيف ١", en: "Host 1", fr: "Hôte 1", de: "Host 1", ru: "Ведущий 1", uk: "Ведучий 1" },
    "میزبان ۲": { ku: "میواندار ٢", ar: "المضيف ٢", en: "Host 2", fr: "Hôte 2", de: "Host 2", ru: "Ведущий 2", uk: "Ведучий 2" },
    "امتیاز": { ku: "خاڵ", ar: "نقطة", en: "pts", fr: "pts", de: "Pkt", ru: "очк.", uk: "б." },
    "گزارش تخلف یا مشکل فنی": { ku: "ڕاپۆرتی کێشە یان سەرپێچی", ar: "إبلاغ عن مخالفة", en: "Report Abuse or Bug", fr: "Signaler", de: "Melden", ru: "Сообщить", uk: "Повідомити" },
    "قوانین، امنیت و حریم خصوصی": { ku: "یاسا، ئاسایش و تایبەتمەندی", ar: "الشروط والخصوصية", en: "Terms & Privacy", fr: "Conditions", de: "AGB", ru: "Правила", uk: "Правила" },
    "من": { ku: "من", ar: "أنا", en: "Me", fr: "Moi", de: "Ich", ru: "Я", uk: "Я" },
    "چت": { ku: "چات", ar: "دردشة", en: "Chat", fr: "Chat", de: "Chat", ru: "Чат", uk: "Чат" },
    "PK / روم": { ku: "PK / ژوور", ar: "PK / غرفة", en: "PK / Room", fr: "PK / Salon", de: "PK / Raum", ru: "PK / Комната", uk: "PK / Кімната" },
    "سطح": { ku: "ئاست", ar: "مستوى", en: "Lv.", fr: "Niv.", de: "Lv.", ru: "Ур.", uk: "Рів." }
  };
  const KEYS = Object.keys(MAP).sort((a, b) => b.length - a.length);

  function tr(str, lang) {
    if (!str || lang === "fa") return str;
    let out = str;
    for (const k of KEYS) {
      const v = MAP[k][lang] || MAP[k].en;
      if (v && out.includes(k)) out = out.split(k).join(v);
    }
    return out;
  }

  let busy = false;
  function apply(lang) {
    if (busy) return;
    busy = true;
    try {
      const code = lang || (window.VitrinI18n ? window.VitrinI18n.getLang() : "fa");
      document.documentElement.lang = code;
      document.documentElement.dir = RTL.has(code) ? "rtl" : "ltr";
      if (document.body) document.body.dir = RTL.has(code) ? "rtl" : "ltr";

      const root = document.body || document.documentElement;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        const p = n.parentElement;
        if (!p || ["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "SELECT", "OPTION"].includes(p.tagName)) continue;
        if (n.__orig === undefined) n.__orig = n.nodeValue;
        const next = code === "fa" ? n.__orig : tr(n.__orig, code);
        if (next !== n.nodeValue) n.nodeValue = next;
      }
      root.querySelectorAll("input[placeholder],textarea[placeholder]").forEach((el) => {
        if (el.dataset.origPh === undefined) el.dataset.origPh = el.placeholder;
        el.placeholder = code === "fa" ? el.dataset.origPh : tr(el.dataset.origPh, code);
      });
    } finally {
      setTimeout(() => { busy = false; }, 70);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const start = window.VitrinI18n ? window.VitrinI18n.getLang() : "fa";
    apply(start);
    setTimeout(() => apply(start), 350);
    window.addEventListener("vitrin:langchange", (e) => apply(e.detail && e.detail.lang));
    const obs = new MutationObserver(() => apply(window.VitrinI18n ? window.VitrinI18n.getLang() : "fa"));
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  });
})();
