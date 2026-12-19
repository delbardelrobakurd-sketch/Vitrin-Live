(function () {
  const LANG_KEY = "vitrin_lang_v1";
  const COUNTRY_KEY = "vitrin_country_v1";

  const COUNTRIES = [
    { code: "IR", dial: "+98", name: "ایران", en: "Iran", lang: "fa" },
    { code: "IQ", dial: "+964", name: "العراق / کوردستان", en: "Iraq (Kurdistan)", lang: "ku" },
    { code: "LT", dial: "+370", name: "Lietuva", en: "Lithuania", lang: "en" },
    { code: "FR", dial: "+33", name: "France", en: "France", lang: "fr" },
    { code: "AT", dial: "+43", name: "Österreich", en: "Austria", lang: "de" },
    { code: "PL", dial: "+48", name: "Polska", en: "Poland", lang: "pl" },
    { code: "FI", dial: "+358", name: "Suomi", en: "Finland", lang: "en" },
    { code: "NO", dial: "+47", name: "Norge", en: "Norway", lang: "en" },
    { code: "SE", dial: "+46", name: "Sverige", en: "Sweden", lang: "sv" },
    { code: "CH", dial: "+41", name: "Schweiz", en: "Switzerland", lang: "de" },
    { code: "NL", dial: "+31", name: "Nederland", en: "Netherlands", lang: "nl" },
    { code: "HU", dial: "+36", name: "Magyarország", en: "Hungary", lang: "en" },
    { code: "RU", dial: "+7", name: "Россия", en: "Russia", lang: "ru" },
    { code: "UA", dial: "+380", name: "Україна", en: "Ukraine", lang: "uk" },
    { code: "AE", dial: "+971", name: "الإمارات", en: "UAE", lang: "ar" },
    { code: "SA", dial: "+966", name: "السعودية", en: "Saudi Arabia", lang: "ar" },
    { code: "QA", dial: "+974", name: "قطر", en: "Qatar", lang: "ar" },
    { code: "KW", dial: "+965", name: "الكويت", en: "Kuwait", lang: "ar" },
    { code: "BH", dial: "+973", name: "البحرين", en: "Bahrain", lang: "ar" },
    { code: "OM", dial: "+968", name: "عمان", en: "Oman", lang: "ar" },
    { code: "JO", dial: "+962", name: "الأردن", en: "Jordan", lang: "ar" },
    { code: "LB", dial: "+961", name: "لبنان", en: "Lebanon", lang: "ar" },
    { code: "EG", dial: "+20", name: "مصر", en: "Egypt", lang: "ar" },
    { code: "MA", dial: "+212", name: "المغرب", en: "Morocco", lang: "ar" },
    { code: "TN", dial: "+216", name: "تونس", en: "Tunisia", lang: "ar" },
    { code: "DZ", dial: "+213", name: "الجزائر", en: "Algeria", lang: "ar" },
    { code: "TR", dial: "+90", name: "Türkiye", en: "Turkey", lang: "tr" },
    { code: "DE", dial: "+49", name: "Deutschland", en: "Germany", lang: "de" },
    { code: "GB", dial: "+44", name: "United Kingdom", en: "UK", lang: "en" },
    { code: "US", dial: "+1", name: "United States", en: "USA", lang: "en" },
    { code: "CA", dial: "+1", name: "Canada", en: "Canada", lang: "en" },
    { code: "AU", dial: "+61", name: "Australia", en: "Australia", lang: "en" },
    { code: "ES", dial: "+34", name: "España", en: "Spain", lang: "es" },
    { code: "IT", dial: "+39", name: "Italia", en: "Italy", lang: "it" },
    { code: "PT", dial: "+351", name: "Portugal", en: "Portugal", lang: "pt" },
    { code: "BR", dial: "+55", name: "Brasil", en: "Brazil", lang: "pt" },
    { code: "JP", dial: "+81", name: "日本", en: "Japan", lang: "ja" },
    { code: "KR", dial: "+82", name: "대한민국", en: "South Korea", lang: "ko" },
    { code: "CN", dial: "+86", name: "中国", en: "China", lang: "zh" },
    { code: "IN", dial: "+91", name: "India", en: "India", lang: "hi" },
    { code: "AF", dial: "+93", name: "افغانستان", en: "Afghanistan", lang: "fa" }
  ];

  const LANGUAGES = [
    { code: "fa", label: "فارسی", dir: "rtl" },
    { code: "ku", label: "کوردی (سۆرانی)", dir: "rtl" },
    { code: "ar", label: "العربية", dir: "rtl" },
    { code: "en", label: "English", dir: "ltr" },
    { code: "fr", label: "Français", dir: "ltr" },
    { code: "de", label: "Deutsch", dir: "ltr" },
    { code: "ru", label: "Русский", dir: "ltr" },
    { code: "uk", label: "Українська", dir: "ltr" },
    { code: "tr", label: "Türkçe", dir: "ltr" },
    { code: "es", label: "Español", dir: "ltr" },
    { code: "it", label: "Italiano", dir: "ltr" },
    { code: "pt", label: "Português", dir: "ltr" },
    { code: "pl", label: "Polski", dir: "ltr" },
    { code: "nl", label: "Nederlands", dir: "ltr" },
    { code: "sv", label: "Svenska", dir: "ltr" },
    { code: "ja", label: "日本語", dir: "ltr" },
    { code: "ko", label: "한국어", dir: "ltr" },
    { code: "zh", label: "中文", dir: "ltr" },
    { code: "hi", label: "हिन्दी", dir: "ltr" }
  ];

  const RTL = new Set(["fa", "ku", "ar", "ur", "he"]);

  function getLang() {
    try { return localStorage.getItem(LANG_KEY) || "fa"; } catch (_) { return "fa"; }
  }
  function getCountry() {
    try {
      const code = localStorage.getItem(COUNTRY_KEY) || "IR";
      return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
    } catch (_) { return COUNTRIES[0]; }
  }
  function setLang(lang) {
    const valid = LANGUAGES.some((l) => l.code === lang) ? lang : "fa";
    try { localStorage.setItem(LANG_KEY, valid); } catch (_) {}
    document.documentElement.lang = valid;
    document.documentElement.dir = RTL.has(valid) ? "rtl" : "ltr";
    window.dispatchEvent(new CustomEvent("vitrin:langchange", { detail: { lang: valid } }));
  }
  function setCountry(code) {
    const c = COUNTRIES.find((x) => x.code === code) || COUNTRIES[0];
    try { localStorage.setItem(COUNTRY_KEY, c.code); } catch (_) {}
    window.dispatchEvent(new CustomEvent("vitrin:countrychange", { detail: c }));
    return c;
  }

  function mountBar() {
    if (document.getElementById("vitrinLocaleBar")) return;
    const bar = document.createElement("div");
    bar.id = "vitrinLocaleBar";
    bar.style.cssText = "position:sticky;top:0;z-index:200;display:flex;gap:6px;padding:7px 10px;background:rgba(16,12,28,.94);backdrop-filter:blur(10px);border-bottom:1px solid rgba(244,114,182,.35);";
    const curLang = getLang();
    const curCountry = getCountry();
    bar.innerHTML = `
      <select id="vblCountrySelect" style="flex:1;padding:6px 8px;border-radius:10px;background:#1c1530;color:#fdf2f8;border:1px solid rgba(251,191,36,.4);font-size:12px;">
        ${COUNTRIES.map((c) => `<option value="${c.code}" ${c.code === curCountry.code ? "selected" : ""}>${c.code} (${c.dial}) — ${c.name}</option>`).join("")}
      </select>
      <select id="vblLangSelect" style="padding:6px 8px;border-radius:10px;background:#1c1530;color:#fde68a;border:1px solid rgba(244,114,182,.5);font-size:12px;">
        ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === curLang ? "selected" : ""}>${l.label}</option>`).join("")}
      </select>
    `;
    document.body.insertBefore(bar, document.body.firstChild);
    const cSel = bar.querySelector("#vblCountrySelect");
    const lSel = bar.querySelector("#vblLangSelect");
    cSel.onchange = () => {
      const c = setCountry(cSel.value);
      if (c.lang && LANGUAGES.some((l) => l.code === c.lang)) { lSel.value = c.lang; setLang(c.lang); }
    };
    lSel.onchange = () => setLang(lSel.value);
  }

  window.VitrinI18n = { COUNTRIES, LANGUAGES, getLang, getCountry, setLang, setCountry, applyLocaleToDOM: (l) => setLang(l || getLang()) };
  document.addEventListener("DOMContentLoaded", () => { mountBar(); setLang(getLang()); });
})();
