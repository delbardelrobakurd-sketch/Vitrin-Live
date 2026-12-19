(function () {
  const LANG_KEY = "vitrin_lang_v1";
  const COUNTRY_KEY = "vitrin_country_v1";

  // فهرست جامع کشورها و پیش‌شماره‌های بین‌المللی (همراه با نگاشت زبان پیشنهادی)
  const COUNTRIES = [
    { code: "IR", dial: "+98", name: "ایران", en: "Iran", lang: "fa" },
    { code: "US", dial: "+1", name: "United States", en: "United States", lang: "en" },
    { code: "CA", dial: "+1", name: "Canada", en: "Canada", lang: "en" },
    { code: "GB", dial: "+44", name: "United Kingdom", en: "United Kingdom", lang: "en" },
    { code: "DE", dial: "+49", name: "Deutschland", en: "Germany", lang: "de" },
    { code: "FR", dial: "+33", name: "France", en: "France", lang: "fr" },
    { code: "ES", dial: "+34", name: "España", en: "Spain", lang: "es" },
    { code: "IT", dial: "+39", name: "Italia", en: "Italy", lang: "it" },
    { code: "PT", dial: "+351", name: "Portugal", en: "Portugal", lang: "pt" },
    { code: "BR", dial: "+55", name: "Brasil", en: "Brazil", lang: "pt" },
    { code: "RU", dial: "+7", name: "Россия", en: "Russia", lang: "ru" },
    { code: "TR", dial: "+90", name: "Türkiye", en: "Turkey", lang: "tr" },
    { code: "AE", dial: "+971", name: "الإمارات", en: "United Arab Emirates", lang: "ar" },
    { code: "SA", dial: "+966", name: "السعودية", en: "Saudi Arabia", lang: "ar" },
    { code: "IQ", dial: "+964", name: "العراق", en: "Iraq", lang: "ar" },
    { code: "QA", dial: "+974", name: "قطر", en: "Qatar", lang: "ar" },
    { code: "KW", dial: "+965", name: "الكويت", en: "Kuwait", lang: "ar" },
    { code: "EG", dial: "+20", name: "مصر", en: "Egypt", lang: "ar" },
    { code: "AF", dial: "+93", name: "افغانستان", en: "Afghanistan", lang: "fa" },
    { code: "TJ", dial: "+992", name: "Тоҷикистон", en: "Tajikistan", lang: "fa" },
    { code: "IN", dial: "+91", name: "India", en: "India", lang: "hi" },
    { code: "PK", dial: "+92", name: "Pakistan", en: "Pakistan", lang: "ur" },
    { code: "CN", dial: "+86", name: "中国", en: "China", lang: "zh" },
    { code: "JP", dial: "+81", name: "日本", en: "Japan", lang: "ja" },
    { code: "KR", dial: "+82", name: "대한민국", en: "South Korea", lang: "ko" },
    { code: "NL", dial: "+31", name: "Nederland", en: "Netherlands", lang: "nl" },
    { code: "PL", dial: "+48", name: "Polska", en: "Poland", lang: "pl" },
    { code: "SE", dial: "+46", name: "Sverige", en: "Sweden", lang: "sv" },
    { code: "NO", dial: "+47", name: "Norge", en: "Norway", lang: "no" },
    { code: "CH", dial: "+41", name: "Schweiz", en: "Switzerland", lang: "de" },
    { code: "AU", dial: "+61", name: "Australia", en: "Australia", lang: "en" },
    { code: "ID", dial: "+62", name: "Indonesia", en: "Indonesia", lang: "id" },
    { code: "MY", dial: "+60", name: "Malaysia", en: "Malaysia", lang: "ms" },
    { code: "TH", dial: "+66", name: "ไทย", en: "Thailand", lang: "th" },
    { code: "VN", dial: "+84", name: "Tiếng Việt", en: "Vietnam", lang: "vi" },
    { code: "IL", dial: "+972", name: "ישראל", en: "Israel", lang: "he" },
    { code: "UA", dial: "+380", name: "Україна", en: "Ukraine", lang: "uk" },
    { code: "GR", dial: "+30", name: "Ελλάδα", en: "Greece", lang: "el" }
  ];

  // زبان‌های پشتیبانی‌شده همراه با جهت متن
  const LANGUAGES = [
    { code: "fa", label: "فارسی", dir: "rtl" },
    { code: "en", label: "English", dir: "ltr" },
    { code: "ar", label: "العربية", dir: "rtl" },
    { code: "tr", label: "Türkçe", dir: "ltr" },
    { code: "de", label: "Deutsch", dir: "ltr" },
    { code: "fr", label: "Français", dir: "ltr" },
    { code: "es", label: "Español", dir: "ltr" },
    { code: "it", label: "Italiano", dir: "ltr" },
    { code: "pt", label: "Português", dir: "ltr" },
    { code: "ru", label: "Русский", dir: "ltr" },
    { code: "zh", label: "中文", dir: "ltr" },
    { code: "ja", label: "日本語", dir: "ltr" },
    { code: "ko", label: "한국어", dir: "ltr" },
    { code: "hi", label: "हिन्दी", dir: "ltr" },
    { code: "ur", label: "اردو", dir: "rtl" },
    { code: "nl", label: "Nederlands", dir: "ltr" },
    { code: "pl", label: "Polski", dir: "ltr" },
    { code: "sv", label: "Svenska", dir: "ltr" },
    { code: "id", label: "Bahasa Indonesia", dir: "ltr" },
    { code: "vi", label: "Tiếng Việt", dir: "ltr" },
    { code: "uk", label: "Українська", dir: "ltr" },
    { code: "el", label: "Ελληνικά", dir: "ltr" },
    { code: "he", label: "עברית", dir: "rtl" }
  ];

  const RTL_LANGS = new Set(["fa", "ar", "ur", "he"]);

  // نگاشت عبارت‌های کلیدی برای ترجمه یکپارچه و بدون باگ
  const PHRASE_MAP = {
    "کیف‌پول و پلن عضویت": {
      en: "Wallet & Membership Plan", ar: "المحفظة وخطة العضوية", tr: "Cüzdan ve Üyelik Planı",
      de: "Wallet & Mitgliedschaft", fr: "Portefeuille et abonnement", es: "Billetera y plan",
      ru: "Кошелёк и подписка", zh: "钱包与会员计划", ja: "ウォレットとプラン", ko: "지갑 및 멤버십"
    },
    "پاداش خوش‌آمدگویی": {
      en: "Welcome Bonus", ar: "مكافأة الترحيب", tr: "Hoş Geldin Bonusu",
      de: "Willkommensbonus", fr: "Bonus de bienvenue", es: "Bono de bienvenida",
      ru: "Приветственный бонус", zh: "欢迎奖励", ja: "ウェルカムボーナス", ko: "웰컴 보너스"
    },
    "ثبت‌نام و ورود (جیمیل + شماره یا گوگل)": {
      en: "Sign Up / Sign In (Gmail + Phone or Google)", ar: "التسجيل والدخول (جيميل + هاتف أو جوجل)",
      tr: "Kayıt / Giriş (Gmail + Telefon veya Google)", de: "Registrieren / Anmelden",
      fr: "Inscription / Connexion", es: "Registro / Acceso", ru: "Вход и регистрация",
      zh: "注册/登录", ja: "登録・ログイン", ko: "가입 및 로그인"
    },
    "ادامه با حساب گوگل (Google)": {
      en: "Continue with Google", ar: "المتابعة عبر Google", tr: "Google ile Devam Et",
      de: "Mit Google fortfahren", fr: "Continuer avec Google", es: "Continuar con Google",
      ru: "Продолжить с Google", zh: "使用 Google 继续", ja: "Googleで続行", ko: "Google로 계속"
    },
    "ارسال کد/لینک تایید به جیمیل": {
      en: "Send Verification Code/Link to Gmail", ar: "إرسال رمز/رابط التحقق إلى Gmail",
      tr: "Gmail'e Doğrulama Kodu/Bağlantısı Gönder", de: "Bestätigungscode an Gmail senden",
      fr: "Envoyer le code/lien à Gmail", es: "Enviar código/enlace a Gmail",
      ru: "Отправить код/ссылку на Gmail", zh: "发送验证码/链接到 Gmail",
      ja: "Gmailに認証コード/リンクを送信", ko: "Gmail로 인증 코드/링크 전송"
    },
    "تایید کد": {
      en: "Verify Code", ar: "تأكيد الرمز", tr: "Kodu Doğrula", de: "Code bestätigen",
      fr: "Vérifier", es: "Verificar", ru: "Подтвердить", zh: "验证", ja: "確認", ko: "확인"
    },
    "خروج از حساب": {
      en: "Sign Out", ar: "تسجيل الخروج", tr: "Çıkış Yap", de: "Abmelden",
      fr: "Déconnexion", es: "Cerrar sesión", ru: "Выйти", zh: "退出登录", ja: "ログアウト", ko: "로그아웃"
    },
    "قوانین، امنیت و حریم خصوصی": {
      en: "Terms, Security & Privacy", ar: "الشروط والأمان والخصوصية", tr: "Kurallar, Güvenlik ve Gizlilik",
      de: "AGB, Sicherheit & Datenschutz", fr: "Conditions, sécurité et confidentialité",
      es: "Términos, seguridad y privacidad", ru: "Правила и конфиденциальность",
      zh: "条款、安全与隐私", ja: "利用規約・セキュリティ・プライバシー", ko: "약관, 보안 및 개인정보"
    },
    "گزارش تخلف یا مشکل فنی": {
      en: "Report Abuse or Bug", ar: "إبلاغ عن مخالفة أو عطل", tr: "İhlal veya Hata Bildir",
      de: "Problem melden", fr: "Signaler", es: "Reportar", ru: "Сообщить о проблеме",
      zh: "举报或反馈问题", ja: "通報・不具合報告", ko: "신고 및 오류 제보"
    },
    "رز سرخ": { en: "Red Rose", ar: "وردة حمراء", tr: "Kırmızı Gül", de: "Rote Rose", fr: "Rose rouge", es: "Rosa roja", ru: "Красная роза", zh: "红玫瑰", ja: "赤いバラ", ko: "붉은 장미" },
    "ستاره صحنه": { en: "Stage Star", ar: "نجم المسرح", tr: "Sahne Yıldızı", de: "Bühnenstern", fr: "Étoile", es: "Estrella", ru: "Звезда", zh: "舞台之星", ja: "ステージスター", ko: "무대 스타" },
    "تاج طلا": { en: "Golden Crown", ar: "تاج ذهبي", tr: "Altın Taç", de: "Goldkrone", fr: "Couronne d'or", es: "Corona de oro", ru: "Золотая корона", zh: "金冠", ja: "金の王冠", ko: "황금 왕관" },
    "کاخ ویترین": { en: "Vitrin Palace", ar: "قصر فيترين", tr: "Vitrin Sarayı", de: "Vitrin-Palast", fr: "Palais Vitrin", es: "Palacio Vitrin", ru: "Дворец Vitrin", zh: "橱窗宫殿", ja: "ヴィトリン宮殿", ko: "비틀린 궁전" }
  };

  function getLang() {
    try { return localStorage.getItem(LANG_KEY) || "fa"; } catch (_) { return "fa"; }
  }

  function getCountry() {
    try {
      const code = localStorage.getItem(COUNTRY_KEY) || "IR";
      return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
    } catch (_) {
      return COUNTRIES[0];
    }
  }

  function translateText(text, lang) {
    if (!text || lang === "fa") return text;
    const trimmed = text.trim();
    if (PHRASE_MAP[trimmed] && PHRASE_MAP[trimmed][lang]) {
      return text.replace(trimmed, PHRASE_MAP[trimmed][lang]);
    }
    return text;
  }

  let translating = false;
  function applyLocaleToDOM(lang) {
    if (translating) return;
    translating = true;
    try {
      const dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
      document.documentElement.lang = lang;
      document.documentElement.dir = dir;
      if (document.body) document.body.dir = dir;

      const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) {
        const p = n.parentElement;
        if (!p || ["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA"].includes(p.tagName)) continue;
        if (!n.__origText) n.__origText = n.nodeValue;
        const base = n.__origText;
        const next = lang === "fa" ? base : translateText(base, lang);
        if (next !== n.nodeValue) n.nodeValue = next;
      }

      document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach((el) => {
        if (!el.dataset.origPh) el.dataset.origPh = el.placeholder;
        if (lang === "fa") {
          el.placeholder = el.dataset.origPh;
        } else if (el.dataset.origPh.includes("جیمیل")) {
          el.placeholder = "Gmail / Email (Required)";
        } else if (el.dataset.origPh.includes("شماره")) {
          el.placeholder = "Phone number (Required)";
        } else if (el.dataset.origPh.includes("کد تایید")) {
          el.placeholder = "Verification code";
        }
      });
    } finally {
      setTimeout(() => { translating = false; }, 60);
    }
  }

  function setLang(lang) {
    const valid = LANGUAGES.some((l) => l.code === lang) ? lang : "fa";
    try { localStorage.setItem(LANG_KEY, valid); } catch (_) {}
    applyLocaleToDOM(valid);
    window.dispatchEvent(new CustomEvent("vitrin:langchange", { detail: { lang: valid } }));
  }

  function setCountry(code) {
    const c = COUNTRIES.find((x) => x.code === code) || COUNTRIES[0];
    try { localStorage.setItem(COUNTRY_KEY, c.code); } catch (_) {}
    const phoneInput = document.getElementById("vblPhoneInput");
    if (phoneInput && (!phoneInput.value || phoneInput.value.startsWith("+"))) {
      phoneInput.value = c.dial + " ";
    }
    window.dispatchEvent(new CustomEvent("vitrin:countrychange", { detail: c }));
    return c;
  }

  function mountCountryAndLanguageSelectors() {
    if (document.getElementById("vitrinLocaleBar")) return;
    const bar = document.createElement("div");
    bar.id = "vitrinLocaleBar";
    bar.style.cssText = "position:sticky;top:0;z-index:180;display:flex;gap:6px;padding:6px 10px;background:rgba(7,13,26,.92);backdrop-filter:blur(8px);border-bottom:1px solid rgba(251,191,36,.2);";

    const curLang = getLang();
    const curCountry = getCountry();

    bar.innerHTML = `
      <select id="vblCountrySelect" aria-label="Country" style="flex:1;padding:6px 8px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,.35);font-size:12px;">
        ${COUNTRIES.map((c) => `<option value="${c.code}" ${c.code === curCountry.code ? "selected" : ""}>${c.code} (${c.dial}) — ${c.name}</option>`).join("")}
      </select>
      <select id="vblLangSelect" aria-label="Language" style="padding:6px 8px;border-radius:8px;background:#0f172a;color:#fde68a;border:1px solid rgba(251,191,36,.45);font-size:12px;">
        ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === curLang ? "selected" : ""}>${l.label}</option>`).join("")}
      </select>
    `;

    document.body.insertBefore(bar, document.body.firstChild);

    const countrySel = bar.querySelector("#vblCountrySelect");
    const langSel = bar.querySelector("#vblLangSelect");

    countrySel.onchange = () => {
      const c = setCountry(countrySel.value);
      if (c.lang && LANGUAGES.some((l) => l.code === c.lang)) {
        langSel.value = c.lang;
        setLang(c.lang);
      }
    };

    langSel.onchange = () => setLang(langSel.value);

    // همگام‌سازی خودکار با فیلدهای ثبت‌نام در پنل Me
    const authCard = document.getElementById("vitrinAuthCard");
    const phoneInput = document.getElementById("vblPhoneInput");
    if (authCard && !document.getElementById("vblAuthCountryBadge")) {
      const badge = document.createElement("div");
      badge.id = "vblAuthCountryBadge";
      badge.style.cssText = "font-size:11px;color:#94a3b8;margin-bottom:4px;";
      const updateBadge = () => {
        const c = getCountry();
        badge.textContent = `Country: ${c.en} (${c.dial}) • Email OTP only (no SMS fee)`;
      };
      updateBadge();
      authCard.insertBefore(badge, authCard.firstChild.nextSibling);
      window.addEventListener("vitrin:countrychange", updateBadge);
    }
    if (phoneInput && !phoneInput.value) {
      phoneInput.value = curCountry.dial + " ";
    }
  }

  window.VitrinI18n = {
    COUNTRIES,
    LANGUAGES,
    getLang,
    getCountry,
    setLang,
    setCountry,
    applyLocaleToDOM
  };

  document.addEventListener("DOMContentLoaded", function () {
    mountCountryAndLanguageSelectors();
    const initialLang = getLang();
    applyLocaleToDOM(initialLang);
    const obs = new MutationObserver(() => applyLocaleToDOM(getLang()));
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  });
})();
