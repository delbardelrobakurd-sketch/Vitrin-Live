(function () {
  const RTL = new Set(["fa", "ku", "ar", "ur", "he"]);

  const EXACT = {
    "کیف‌پول و پلن عضویت": {
      en: "Wallet & Membership Plan", ar: "المحفظة وخطة العضوية", ku: "جزدان و پلانی ئەندامێتی",
      ja: "ウォレット＆プラン", ko: "지갑 및 멤버십", uk: "Гаманець і план", fr: "Portefeuille et plan",
      de: "Wallet & Plan", ru: "Кошелёк и план", tr: "Cüzdan ve Plan"
    },
    "پاداش خوش‌آمدگویی": {
      en: "Welcome Bonus", ar: "مكافأة الترحيب", ku: "دیاری بەخێرهاتن",
      ja: "ウェルカムボーナス", ko: "웰컴 보너스", uk: "Вітальний бонус", fr: "Bonus de bienvenue",
      de: "Willkommensbonus", ru: "Приветственный бонус", tr: "Hoş Geldin Bonusu"
    },
    "ارزی / ریالی": {
      en: "FX / IRR", ar: "عملات / ريال", ku: "دراو / ڕیاڵ",
      ja: "外貨 / IRR", ko: "외화 / IRR", uk: "Валюта / IRR", fr: "Devises / IRR",
      de: "Devisen / IRR", ru: "Валюта / IRR", tr: "Döviz / IRR"
    },
    "دلاری (USD)": {
      en: "USD", ar: "دولار (USD)", ku: "دۆلار (USD)",
      ja: "USD", ko: "USD", uk: "USD", fr: "USD", de: "USD", ru: "USD", tr: "USD"
    },
    "سکه": {
      en: "Coins", ar: "عملات", ku: "سکە",
      ja: "コイン", ko: "코인", uk: "Монети", fr: "Pièces", de: "Münzen", ru: "Монеты", tr: "Jeton"
    },
    "رز سرخ": { en: "Red Rose", ar: "وردة حمراء", ku: "گوڵی سوور", ja: "赤いバラ", ko: "붉은 장미", uk: "Червона троянда", fr: "Rose rouge", de: "Rote Rose", ru: "Красная роза", tr: "Kırmızı Gül" },
    "ستاره صحنه": { en: "Stage Star", ar: "نجم المسرح", ku: "ئەستێرەی سەکۆ", ja: "ステージスター", ko: "무대 스타", uk: "Зірка сцени", fr: "Star de scène", de: "Bühnenstar", ru: "Звезда сцены", tr: "Sahne Yıldızı" },
    "تاج طلا": { en: "Golden Crown", ar: "تاج ذهبي", ku: "تاجی زێڕ", ja: "金の王冠", ko: "황금 왕관", uk: "Золота корона", fr: "Couronne d'or", de: "Goldkrone", ru: "Золотая корона", tr: "Altın Taç" },
    "کاخ ویترین": { en: "Vitrin Palace", ar: "قصر فيترين", ku: "کۆشکی ڤیترین", ja: "ヴィトリン宮殿", ko: "비틀린 궁전", uk: "Палац Vitrin", fr: "Palais Vitrin", de: "Vitrin-Palast", ru: "Дворец Vitrin", tr: "Vitrin Sarayı" },
    "قوانین و امنیت: ثبت‌نام رایگان است؛ سکه‌های پاداش فقط برای تعامل درون اتاق‌ها کاربرد دارند. ارسال محتوای خلاف قوانین، کلاهبرداری یا مزاحمت منجر به محدودسازی حساب می‌شود.": {
      en: "Terms & Safety: Sign-up is free; bonus coins are for in-room interaction only. Policy violations, fraud, or harassment may restrict your account.",
      ar: "الشروط والأمان: التسجيل مجاني؛ عملات المكافأة للتفاعل داخل الغرف فقط. المخالفات أو الاحتيال قد تؤدي لتقييد الحساب.",
      ku: "یاسا و ئاسایش: تۆمارکردن بێبەرامبەرە؛ سکەی دیاری تەنها بۆ کارلێکی ناو ژوورەکانە.",
      ja: "利用規約と安全：登録は無料です。ボーナスコインはルーム内交流専用です。規約違反や迷惑行為はアカウント制限の対象となります。",
      ko: "약관 및 안전: 가입은 무료이며 보너스 코인은 룸 내 소통 전용입니다. 위반 시 계정이 제한될 수 있습니다.",
      uk: "Правила та безпека: реєстрація безкоштовна; бонусні монети лише для взаємодії в кімнатах.",
      fr: "Règles et sécurité : inscription gratuite ; les pièces bonus servent uniquement aux salons.",
      de: "Regeln & Sicherheit: Registrierung kostenlos; Bonusmünzen nur für Räume.",
      ru: "Правила и безопасность: регистрация бесплатна; бонусные монеты только для комнат.",
      tr: "Kurallar ve Güvenlik: Kayıt ücretsizdir; bonus jetonlar yalnızca oda içi etkileşim içindir."
    },
    "پیام‌ها و اتاق‌های اخیر": { en: "Recent Chats & Rooms", ar: "الرسائل والغرف الأخيرة", ku: "نامە و ژوورە نوێیەکان", ja: "最近のチャットとルーム", ko: "최근 채팅 및 룸", uk: "Останні чати", fr: "Discussions récentes", de: "Chats & Räume", ru: "Недавние чаты", tr: "Son Sohbetler" },
    "پشتیبانی ویترین": { en: "Vitrin Support", ar: "دعم فيترين", ku: "پشتگیری ڤیترین", ja: "Vitrinサポート", ko: "Vitrin 고객센터", uk: "Підтримка", fr: "Support", de: "Support", ru: "Поддержка", tr: "Destek" },
    "اتاق PK شبانه": { en: "Night PK Room", ar: "غرفة PK الليلية", ku: "ژووری PK شەوانە", ja: "ナイトPKルーム", ko: "나이트 PK 룸", uk: "Нічна PK-кімната", fr: "Salon PK", de: "PK-Raum", ru: "PK-комната", tr: "Gece PK Odası" },
    "باشگاه هدایا": { en: "Gifts Club", ar: "نادي الهدايا", ku: "یانەی دیارییەکان", ja: "ギフトクラブ", ko: "선물 클럽", uk: "Клуб подарунків", fr: "Club cadeaux", de: "Geschenke-Club", ru: "Клуб подарков", tr: "Hediye Kulübü" },
    "آنلاین": { en: "Online", ar: "متصل", ku: "سەرهێڵ", ja: "オンライン", ko: "온라인", uk: "Онлайн", fr: "En ligne", de: "Online", ru: "Онлайн", tr: "Çevrimiçi" },
    "فعال": { en: "Active", ar: "نشط", ku: "چالاک", ja: "アクティブ", ko: "활성", uk: "Активно", fr: "Actif", de: "Aktiv", ru: "Активно", tr: "Aktif" },
    "1 جدید": { en: "1 new", ar: "١ جديد", ku: "١ نوێ", ja: "1件の新着", ko: "새 알림 1", uk: "1 нове", fr: "1 nouveau", de: "1 neu", ru: "1 новое", tr: "1 yeni" },
    "Realmatch • کشف سریع": { en: "Realmatch • Quick Match", ar: "Realmatch • اكتشاف سريع", ku: "Realmatch • دۆزینەوەی خێرا", ja: "Realmatch・クイックマッチ", ko: "Realmatch • 빠른 매칭", uk: "Realmatch • Швидкий пошук", fr: "Realmatch • Découverte", de: "Realmatch • Match", ru: "Realmatch • Поиск", tr: "Realmatch • Eşleşme" },
    "علاقه‌مندی ❤️": { en: "Like ❤️", ar: "إعجاب ❤️", ku: "حەزلێکردن ❤️", ja: "いいね ❤️", ko: "좋아요 ❤️", uk: "Вподобати ❤️", fr: "J'aime ❤️", de: "Gefällt mir ❤️", ru: "Нравится ❤️", tr: "Beğen ❤️" },
    "رد کردن": { en: "Skip", ar: "تخطي", ku: "تێپەڕاندن", ja: "スキップ", ko: "건너뛰기", uk: "Пропустити", fr: "Passer", de: "Überspringen", ru: "Пропустить", tr: "Geç" },
    "حساب مهمان Vitrin": { en: "Vitrin Guest Account", ar: "حساب ضيف Vitrin", ku: "هەژماری میوانی Vitrin", ja: "Vitrinゲストアカウント", ko: "Vitrin 게스트 계정", uk: "Гостьовий акаунт Vitrin", fr: "Compte invité Vitrin", de: "Vitrin Gastkonto", ru: "Гостевой аккаунт Vitrin", tr: "Vitrin Misafir Hesabı" },
    "تسویه حساب و گزارش": { en: "Payouts & Reports", ar: "السحب والتقارير", ku: "راکشانی پارە و ڕاپۆرت", ja: "出金とレポート", ko: "출금 및 리포트", uk: "Виплати та звіти", fr: "Retraits et rapports", de: "Auszahlung & Berichte", ru: "Вывод и отчёты", tr: "Ödeme ve Raporlar" },
    "حداقل ۱۰٬۰۰۰ سکه": { en: "Min 10,000 coins", ar: "الحد الأدنى ١٠٬٠٠٠ عملة", ku: "کەمترین ١٠٬٠٠٠ سکە", ja: "最低10,000コイン", ko: "최소 10,000 코인", uk: "Мін. 10 000 монет", fr: "Min. 10 000 pièces", de: "Min. 10.000 Münzen", ru: "Мин. 10 000 монет", tr: "Min. 10.000 jeton" },
    "مقدار سکه": { en: "Coin amount", ar: "عدد العملات", ku: "بڕی سکە", ja: "コイン数", ko: "코인 수량", uk: "Сума монет", fr: "Montant", de: "Münzbetrag", ru: "Сумма монет", tr: "Jeton miktarı" },
    "ثبت": { en: "Submit", ar: "إرسال", ku: "تۆمارکردن", ja: "送信", ko: "제출", uk: "Надіслати", fr: "Envoyer", de: "Senden", ru: "Отправить", tr: "Gönder" },
    "+ آگهی / پست": { en: "+ Ad / Post", ar: "+ إعلان / منشور", ku: "+ ڕیکلام / پۆست", ja: "+ 投稿 / 広告", ko: "+ 게시", uk: "+ Пост", fr: "+ Annonce", de: "+ Anzeige", ru: "+ Пост", tr: "+ İlan" },
    "ویترین زنده و فید موبایل": { en: "Live Vitrin & Mobile Feed", ar: "فيترين مباشر وخلاصة الجوال", ku: "ڤیترینی ڕاستەوخۆ", ja: "Vitrinライブ＆フィード", ko: "라이브 피드", uk: "Стрічка Vitrin", fr: "Vitrin Live", de: "Live-Vitrin", ru: "Лента Vitrin", tr: "Canlı Vitrin" },
    "جستجو در ویترین...": { en: "Search Vitrin...", ar: "ابحث في فيترين...", ku: "گەڕان لە ڤیترین...", ja: "Vitrinを検索...", ko: "검색...", uk: "Пошук...", fr: "Rechercher...", de: "Suchen...", ru: "Поиск...", tr: "Ara..." },
    "همه": { en: "All", ar: "الكل", ku: "هەموو", ja: "すべて", ko: "전체", uk: "Усе", fr: "Tout", de: "Alle", ru: "Все", tr: "Tümü" },
    "زنده": { en: "Live", ar: "مباشر", ku: "ڕاستەوخۆ", ja: "ライブ", ko: "라이브", uk: "Ефір", fr: "Direct", de: "Live", ru: "Эфир", tr: "Canlı" },
    "فروشگاه": { en: "Shop", ar: "المتجر", ku: "فرۆشگا", ja: "ショップ", ko: "쇼핑", uk: "Магазин", fr: "Boutique", de: "Shop", ru: "Магазин", tr: "Mağaza" },
    "خدمات": { en: "Services", ar: "الخدمات", ku: "خزمەتگوزاری", ja: "サービス", ko: "서비스", uk: "Послуги", fr: "Services", de: "Dienste", ru: "Услуги", tr: "Hizmetler" },
    "چالش PK زنده": { en: "Live PK Battle", ar: "تحدي PK مباشر", ku: "چالاکی PK ڕاستەوخۆ", ja: "ライブPKバトル", ko: "PK 배틀", uk: "PK-битва", fr: "Duel PK", de: "PK-Duell", ru: "PK-битва", tr: "Canlı PK" },
    "میزبان ۱": { en: "Host 1", ar: "المضيف ١", ku: "میواندار ١", ja: "ホスト1", ko: "호스트 1", uk: "Ведучий 1", fr: "Hôte 1", de: "Host 1", ru: "Ведущий 1", tr: "Sunucu 1" },
    "میزبان ۲": { en: "Host 2", ar: "المضيف ٢", ku: "میواندار ٢", ja: "ホスト2", ko: "호스트 2", uk: "Ведучий 2", fr: "Hôte 2", de: "Host 2", ru: "Ведущий 2", tr: "Sunucu 2" },
    "گزارش تخلف یا مشکل فنی": { en: "Report Abuse or Bug", ar: "إبلاغ عن مخالفة", ku: "ڕاپۆرتی کێشە", ja: "通報・不具合", ko: "신고/오류", uk: "Повідомити", fr: "Signaler", de: "Melden", ru: "Сообщить", tr: "Bildir" },
    "قوانین، امنیت و حریم خصوصی": { en: "Terms, Security & Privacy", ar: "الشروط والخصوصية", ku: "یاسا و تایبەتمەندی", ja: "規約・プライバシー", ko: "약관·개인정보", uk: "Правила", fr: "Conditions", de: "AGB", ru: "Правила", tr: "Kurallar" },
    "من": { en: "Me", ar: "أنا", ku: "من", ja: "マイ", ko: "나", uk: "Я", fr: "Moi", de: "Ich", ru: "Я", tr: "Ben" },
    "چت": { en: "Chat", ar: "دردشة", ku: "چات", ja: "チャット", ko: "채팅", uk: "Чат", fr: "Chat", de: "Chat", ru: "Чат", tr: "Sohbet" },
    "PK / روم": { en: "PK / Room", ar: "PK / غرفة", ku: "PK / ژوور", ja: "PK / ルーム", ko: "PK / 룸", uk: "PK / Кімната", fr: "PK / Salon", de: "PK / Raum", ru: "PK / Комната", tr: "PK / Oda" }
  };

  function trExact(raw, lang) {
    if (!raw || lang === "fa") return raw;
    const trimmed = raw.trim();
    if (!trimmed) return raw;
    const entry = EXACT[trimmed];
    if (!entry) return raw;
    const mapped = entry[lang] || entry.en;
    return mapped ? raw.replace(trimmed, mapped) : raw;
  }

  function injectFixes() {
    if (document.getElementById("vitrinPolishV2")) return;
    const st = document.createElement("style");
    st.id = "vitrinPolishV2";
    st.textContent = `
      /* جلوگیری از برش چیپ اول در نوار افقی */
      .vbl-chips, .filter-chips, [class*="chips"], [class*="tabs-row"] {
        overflow-x: auto !important;
        padding-inline: 16px !important;
        scroll-padding-inline: 16px !important;
      }
      /* تم شاداب طلایی، رزگلد، صورتی، گلبهی و یاسی */
      body {
        background:
          radial-gradient(circle at 12% 0%, rgba(244, 114, 182, 0.22), transparent 36%),
          radial-gradient(circle at 88% 8%, rgba(192, 132, 252, 0.22), transparent 36%),
          radial-gradient(circle at 50% 100%, rgba(251, 146, 60, 0.16), transparent 45%),
          #0c0716 !important;
      }
    `;
    document.head.appendChild(st);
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
        const next = code === "fa" ? n.__orig : trExact(n.__orig, code);
        if (next !== n.nodeValue) n.nodeValue = next;
      }
      root.querySelectorAll("input[placeholder],textarea[placeholder]").forEach((el) => {
        if (el.dataset.origPh === undefined) el.dataset.origPh = el.placeholder;
        el.placeholder = code === "fa" ? el.dataset.origPh : trExact(el.dataset.origPh, code);
      });
      injectFixes();
    } finally {
      setTimeout(() => { busy = false; }, 80);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectFixes();
    const start = window.VitrinI18n ? window.VitrinI18n.getLang() : "fa";
    apply(start);
    setTimeout(() => apply(start), 350);
    window.addEventListener("vitrin:langchange", (e) => apply(e.detail && e.detail.lang));
    const obs = new MutationObserver(() => apply(window.VitrinI18n ? window.VitrinI18n.getLang() : "fa"));
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  });
})();
