(function () {
  const DICT = {
    "+ آگهی / پست": { en: "+ Ad / Post", ar: "+ إعلان / منشور", tr: "+ İlan / Gönderi", de: "+ Anzeige / Post", fr: "+ Annonce / Post", es: "+ Anuncio / Post", ru: "+ Объявление", zh: "+ 发布", ja: "+ 投稿", ko: "+ 게시" },
    "ویترین زنده و فید موبایل": { en: "Live Vitrin & Mobile Feed", ar: "فيترين مباشر وخلاصة الجوال", tr: "Canlı Vitrin ve Mobil Akış", de: "Live-Vitrin & Feed", fr: "Vitrin Live & Flux", es: "Vitrin en vivo", ru: "Лента и эфиры", zh: "直播与动态", ja: "ライブ＆フィード", ko: "라이브 및 피드" },
    "جستجو در ویترین...": { en: "Search Vitrin...", ar: "ابحث في فيترين...", tr: "Vitrin'de ara...", de: "Vitrin durchsuchen...", fr: "Rechercher...", es: "Buscar...", ru: "Поиск...", zh: "搜索...", ja: "検索...", ko: "검색..." },
    "همه": { en: "All", ar: "الكل", tr: "Tümü", de: "Alle", fr: "Tout", es: "Todo", ru: "Все", zh: "全部", ja: "すべて", ko: "전체" },
    "زنده": { en: "Live", ar: "مباشر", tr: "Canlı", de: "Live", fr: "Direct", es: "En vivo", ru: "Эфир", zh: "直播", ja: "ライブ", ko: "라이브" },
    "فروشگاه": { en: "Shop", ar: "المتجر", tr: "Mağaza", de: "Shop", fr: "Boutique", es: "Tienda", ru: "Магазин", zh: "商城", ja: "ショップ", ko: "쇼핑" },
    "خدمات": { en: "Services", ar: "الخدمات", tr: "Hizmetler", de: "Dienste", fr: "Services", es: "Servicios", ru: "Услуги", zh: "服务", ja: "サービス", ko: "서비스" },
    "چالش PK زنده": { en: "Live PK Battle", ar: "تحدي PK مباشر", tr: "Canlı PK Düellosu", de: "Live-PK-Duell", fr: "Duel PK en direct", es: "Batalla PK en vivo", ru: "PK-битва", zh: "PK 对决", ja: "PKバトル", ko: "PK 배틀" },
    "میزبان ۱": { en: "Host 1", ar: "المضيف ١", tr: "Sunucu 1", de: "Host 1", fr: "Hôte 1", es: "Anfitrión 1", ru: "Ведущий 1", zh: "主播 1", ja: "ホスト1", ko: "호스트 1" },
    "میزبان ۲": { en: "Host 2", ar: "المضيف ٢", tr: "Sunucu 2", de: "Host 2", fr: "Hôte 2", es: "Anfitrión 2", ru: "Ведущий 2", zh: "主播 2", ja: "ホスト2", ko: "호스트 2" },
    "امتیاز": { en: "pts", ar: "نقطة", tr: "puan", de: "Pkt", fr: "pts", es: "pts", ru: "очк.", zh: "分", ja: "pt", ko: "점" },
    "گزارش تخلف یا مشکل فنی": { en: "Report Abuse or Bug", ar: "إبلاغ عن مخالفة أو عطل", tr: "İhlal veya Hata Bildir", de: "Problem melden", fr: "Signaler", es: "Reportar", ru: "Сообщить о проблеме", zh: "举报或反馈", ja: "通報・不具合", ko: "신고・오류" },
    "قوانین، امنیت و حریم خصوصی": { en: "Terms, Security & Privacy", ar: "الشروط والأمان والخصوصية", tr: "Kurallar, Güvenlik ve Gizlilik", de: "AGB & Datenschutz", fr: "Conditions & Confidentialité", es: "Términos y Privacidad", ru: "Правила и конфиденциальность", zh: "条款与隐私", ja: "規約・プライバシー", ko: "약관・개인정보" },
    "من": { en: "Me", ar: "أنا", tr: "Ben", de: "Ich", fr: "Moi", es: "Yo", ru: "Я", zh: "我", ja: "マイ", ko: "나" },
    "چت": { en: "Chat", ar: "دردشة", tr: "Sohbet", de: "Chat", fr: "Chat", es: "Chat", ru: "Чат", zh: "聊天", ja: "チャット", ko: "채팅" },
    "PK / روم": { en: "PK / Room", ar: "PK / غرفة", tr: "PK / Oda", de: "PK / Raum", fr: "PK / Salon", es: "PK / Sala", ru: "PK / Комната", zh: "PK / 房间", ja: "PK / ルーム", ko: "PK / 룸" }
  };

  const RTL = new Set(["fa", "ar", "ur", "he"]);

  function inject3DCenterStyles() {
    if (document.getElementById("vitrin3dDockStyle")) return;
    const st = document.createElement("style");
    st.id = "vitrin3dDockStyle";
    st.textContent = `
      #vblBottomDock {
        position: relative;
        overflow: visible !important;
      }
      #vblBottomDock .vbl-center-3d,
      #vblBottomDock [data-view="gala"],
      #vblBottomDock .center-btn {
        position: relative;
        transform: translateY(-16px) scale(1.08);
        border-radius: 999px !important;
        padding: 10px 18px !important;
        background: linear-gradient(145deg, #fde047, #f59e0b 52%, #db2777) !important;
        color: #090d16 !important;
        font-weight: 800 !important;
        box-shadow:
          0 10px 24px rgba(245, 158, 11, .48),
          0 4px 0 #92400e,
          inset 0 2px 3px rgba(255, 255, 255, .75) !important;
        border: 1px solid rgba(255, 255, 255, .45) !important;
        z-index: 20;
      }
      #vblBottomDock .vbl-center-3d:active,
      #vblBottomDock [data-view="gala"]:active {
        transform: translateY(-12px) scale(1.02);
        box-shadow:
          0 5px 12px rgba(245, 158, 11, .35),
          0 1px 0 #92400e !important;
      }
    `;
    document.head.appendChild(st);

    const dock = document.getElementById("vblBottomDock");
    if (dock) {
      const btns = Array.from(dock.querySelectorAll("button,a"));
      const mid = btns.find((b) => /gala/i.test(b.textContent || "")) || btns[Math.floor(btns.length / 2)];
      if (mid) mid.classList.add("vbl-center-3d");
    }
  }

  function translateElement(el, lang) {
    if (!el || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(el.tagName)) return;
    if (el.id === "vblLangSelect" || el.id === "vblCountrySelect") return;

    if (typeof el.placeholder === "string" && el.placeholder.trim()) {
      if (!el.dataset.origPh) el.dataset.origPh = el.placeholder;
      const base = el.dataset.origPh.trim();
      if (lang === "fa") {
        el.placeholder = el.dataset.origPh;
      } else if (DICT[base] && DICT[base][lang]) {
        el.placeholder = DICT[base][lang];
      }
    }

    el.childNodes.forEach((node) => {
      if (node.nodeType === 3) {
        if (!node.__orig) node.__orig = node.nodeValue;
        const raw = node.__orig;
        const trimmed = raw.trim();
        if (!trimmed) return;
        if (lang === "fa") {
          node.nodeValue = raw;
          return;
        }
        if (DICT[trimmed] && DICT[trimmed][lang]) {
          node.nodeValue = raw.replace(trimmed, DICT[trimmed][lang]);
          return;
        }
        // جایگزینی زیرعبارت‌های داخل جملات (مثل "897 امتیاز")
        let next = raw;
        Object.keys(DICT).forEach((k) => {
          if (raw.includes(k) && DICT[k][lang]) {
            next = next.split(k).join(DICT[k][lang]);
          }
        });
        if (next !== raw) node.nodeValue = next;
      }
    });
  }

  let busy = false;
  function runFullI18n(lang) {
    if (busy) return;
    busy = true;
    try {
      const code = lang || (window.VitrinI18n ? window.VitrinI18n.getLang() : "fa");
      document.documentElement.lang = code;
      document.documentElement.dir = RTL.has(code) ? "rtl" : "ltr";
      if (document.body) document.body.dir = RTL.has(code) ? "rtl" : "ltr";

      const all = document.body ? document.body.querySelectorAll("*") : [];
      for (let i = 0; i < all.length; i++) {
        translateElement(all[i], code);
      }
      inject3DCenterStyles();
    } finally {
      setTimeout(() => { busy = false; }, 80);
    }
  }

  // هماهنگ‌سازی دکمه EN / FA با سیستم چندزبانه اصلی تا تداخل نکند
  function hookToggleBtn() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("button,a");
      if (!btn) return;
      const txt = (btn.textContent || "").trim();
      if (txt === "EN / FA" || txt === "FA / EN") {
        setTimeout(() => {
          const cur = document.documentElement.lang === "fa" ? "en" : "fa";
          if (window.VitrinI18n && typeof window.VitrinI18n.setLang === "function") {
            window.VitrinI18n.setLang(cur);
          }
          runFullI18n(cur);
        }, 40);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    inject3DCenterStyles();
    hookToggleBtn();
    const startLang = window.VitrinI18n ? window.VitrinI18n.getLang() : "fa";
    runFullI18n(startLang);
    setTimeout(() => runFullI18n(startLang), 400);

    window.addEventListener("vitrin:langchange", (ev) => {
      const l = (ev && ev.detail && ev.detail.lang) || "fa";
      runFullI18n(l);
    });

    const obs = new MutationObserver(() => {
      const l = window.VitrinI18n ? window.VitrinI18n.getLang() : "fa";
      runFullI18n(l);
    });
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  });
})();
