(function () {
  const RTL = new Set(["fa", "ar", "ur", "he"]);

  const PHRASES = {
    "حساب مهمان Vitrin": { en: "Vitrin Guest Account", ar: "حساب ضيف Vitrin", ja: "Vitrinゲストアカウント", tr: "Vitrin Misafir Hesabı", de: "Vitrin Gastkonto", fr: "Compte invité Vitrin", es: "Cuenta invitada Vitrin", ru: "Гостевой аккаунт Vitrin", zh: "Vitrin 访客账户", ko: "Vitrin 게스트 계정" },
    "موجودی سکه:": { en: "Coins:", ar: "الرصيد:", ja: "コイン:", tr: "Bakiye:", de: "Münzen:", fr: "Pièces:", es: "Monedas:", ru: "Монеты:", zh: "金币:", ko: "코인:" },
    "تسویه حساب و گزارش": { en: "Payouts & Reports", ar: "السحب والتقارير", ja: "出金とレポート", tr: "Ödeme ve Raporlar", de: "Auszahlung & Berichte", fr: "Retraits et rapports", es: "Retiros y reportes", ru: "Вывод и отчёты", zh: "提现与报告", ko: "출금 및 리포트" },
    "حداقل ۱۰٬۰۰۰ سکه": { en: "Min 10,000 coins", ar: "الحد الأدنى ١٠٬٠٠٠ عملة", ja: "最低10,000コイン", tr: "Min 10.000 jeton", de: "Min. 10.000 Münzen", fr: "Min. 10 000 pièces", es: "Mín. 10 000 monedas", ru: "Мин. 10 000 монет", zh: "最低 10,000 金币", ko: "최소 10,000 코인" },
    "مقدار سکه": { en: "Coin amount", ar: "عدد العملات", ja: "コイン数", tr: "Jeton miktarı", de: "Münzbetrag", fr: "Montant", es: "Cantidad", ru: "Сумма монет", zh: "金币数量", ko: "코인 수량" },
    "ثبت": { en: "Submit", ar: "إرسال", ja: "送信", tr: "Gönder", de: "Senden", fr: "Envoyer", es: "Enviar", ru: "Отправить", zh: "提交", ko: "제출" },
    "تازه‌وارد": { en: "Newcomer", ar: "مبتدئ", ja: "初心者", tr: "Yeni Üye", de: "Neuling", fr: "Nouveau", es: "Nuevo", ru: "Новичок", zh: "新手", ko: "신규" },
    "برنزی": { en: "Bronze", ar: "برونزي", ja: "ブロンズ", tr: "Bronz", de: "Bronze", fr: "Bronze", es: "Bronce", ru: "Бронза", zh: "青铜", ko: "브론즈" },
    "نقره‌ای": { en: "Silver", ar: "فضي", ja: "シルバー", tr: "Gümüş", de: "Silber", fr: "Argent", es: "Plata", ru: "Серебро", zh: "白银", ko: "실버" },
    "طلایی VIP": { en: "Gold VIP", ar: "ذهبي VIP", ja: "ゴールドVIP", tr: "Altın VIP", de: "Gold VIP", fr: "Or VIP", es: "Oro VIP", ru: "Золото VIP", zh: "黄金 VIP", ko: "골드 VIP" },
    "الماس": { en: "Diamond", ar: "ماسي", ja: "ダイヤモンド", tr: "Elmas", de: "Diamant", fr: "Diamant", es: "Diamante", ru: "Алмаз", zh: "钻石", ko: "다이아몬드" },
    "افسانه ویترین": { en: "Vitrin Legend", ar: "أسطورة فيترين", ja: "Vitrinレジェンド", tr: "Vitrin Efsanesi", de: "Vitrin-Legende", fr: "Légende Vitrin", es: "Leyenda Vitrin", ru: "Легенда Vitrin", zh: "Vitrin 传说", ko: "Vitrin 레전드" },
    "برای رسیدن به مقام بالاتر باید در اتاق‌ها فعالیت کنید یا آپشن‌های زیر را تهیه نمایید:": {
      en: "Stay active in rooms or get upgrades below to rank up:",
      ar: "تفاعل في الغرف أو اشترِ الترقيات التالية لرفع مستواك:",
      ja: "ランクアップにはルームで活動するか下のアップグレードを購入してください:",
      tr: "Yükselmek için odalarda aktif olun veya seçenekleri alın:",
      de: "Für den Aufstieg in Räumen aktiv sein oder Upgrades kaufen:",
      fr: "Participez aux salons ou achetez ces options pour monter:",
      es: "Participa en salas o compra mejoras para subir de rango:",
      ru: "Активничайте в комнатах или купите улучшения для роста ранга:",
      zh: "在房间活跃或购买以下升级以提升等级：",
      ko: "랭크업을 위해 룸에서 활동하거나 업그레이드를 구매하세요:"
    },
    "قاب طلایی پروفایل": { en: "Gold Profile Frame", ar: "إطار ذهبي للملف", ja: "ゴールドフレーム", tr: "Altın Profil Çerçevesi", de: "Goldrahmen", fr: "Cadre doré", es: "Marco dorado", ru: "Золотая рамка", zh: "金色头像框", ko: "골드 프레임" },
    "نشان VIP ماهانه": { en: "Monthly VIP Badge", ar: "شارة VIP شهرية", ja: "月間VIPバッジ", tr: "Aylık VIP Rozeti", de: "Monats-VIP-Abzeichen", fr: "Badge VIP mensuel", es: "Insignia VIP mensual", ru: "VIP-значок", zh: "月度 VIP 徽章", ko: "월간 VIP 배지" },
    "ورود ویژه به روم": { en: "VIP Room Entry", ar: "دخول مميز للغرفة", ja: "特別ルーム入場", tr: "Özel Oda Girişi", de: "VIP-Raumeintritt", fr: "Entrée VIP", es: "Entrada VIP", ru: "Особый вход", zh: "专属进场特效", ko: "특별 입장 효과" },
    "فعال": { en: "Active", ar: "نشط", ja: "有効", tr: "Aktif", de: "Aktiv", fr: "Actif", es: "Activo", ru: "Активно", zh: "已启用", ko: "활성" },
    "ثبت‌نام و ورود (جیمیل + شماره یا گوگل)": { en: "Sign Up / Sign In (Gmail + Phone or Google)", ar: "التسجيل والدخول (جيميل + هاتف أو جوجل)", ja: "登録・ログイン（Gmail＋番号またはGoogle）", tr: "Kayıt / Giriş (Gmail + Telefon veya Google)", de: "Registrieren / Anmelden", fr: "Inscription / Connexion", es: "Registro / Acceso", ru: "Вход и регистрация", zh: "注册/登录", ko: "가입 및 로그인" },
    "ادامه با حساب گوگل (Google)": { en: "Continue with Google", ar: "المتابعة عبر Google", ja: "Googleで続行", tr: "Google ile Devam Et", de: "Mit Google fortfahren", fr: "Continuer avec Google", es: "Continuar con Google", ru: "Продолжить с Google", zh: "使用 Google 继续", ko: "Google로 계속" },
    "جیمیل یا ایمیل (الزامی)": { en: "Gmail or Email (Required)", ar: "جيميل أو بريد إلكتروني (إجباري)", ja: "Gmail・メール（必須）", tr: "Gmail veya E-posta (Zorunlu)", de: "Gmail / E-Mail (Erforderlich)", fr: "Gmail / E-mail (Obligatoire)", es: "Gmail / Correo (Obligatorio)", ru: "Gmail / Email (Обязательно)", zh: "Gmail 或邮箱（必填）", ko: "Gmail 또는 이메일 (필수)" },
    "شماره موبایل (الزامی: 0912... یا +98912...)": { en: "Phone number (Required: +98...)", ar: "رقم الهاتف (إجباري: +98...)", ja: "電話番号（必須: +98...）", tr: "Telefon (Zorunlu: +98...)", de: "Telefon (Erforderlich)", fr: "Téléphone (Obligatoire)", es: "Teléfono (Obligatorio)", ru: "Телефон (Обязательно)", zh: "手机号（必填）", ko: "전화번호 (필수)" },
    "ارسال کد/لینک تایید به جیمیل": { en: "Send Code/Link to Gmail", ar: "إرسال رمز/رابط التحقق إلى Gmail", ja: "Gmailに認証コード/リンクを送信", tr: "Gmail'e Kod/Bağlantı Gönder", de: "Code/Link an Gmail senden", fr: "Envoyer code/lien à Gmail", es: "Enviar código/enlace", ru: "Отправить код/ссылку", zh: "发送验证码/链接", ko: "인증 코드/링크 전송" },
    "کد تایید ارسال‌شده به جیمیل": { en: "Verification code from Gmail", ar: "رمز التحقق المرسل إلى Gmail", ja: "Gmailの認証コード", tr: "Gmail doğrulama kodu", de: "Bestätigungscode", fr: "Code de vérification", es: "Código de verificación", ru: "Код подтверждения", zh: "Gmail 验证码", ko: "인증 코드" },
    "تایید کد": { en: "Verify", ar: "تأكيد", ja: "確認", tr: "Doğrula", de: "Bestätigen", fr: "Valider", es: "Verificar", ru: "Подтвердить", zh: "验证", ko: "확인" },
    "مهمان": { en: "Guest", ar: "ضيف", ja: "ゲスト", tr: "Misafir", de: "Gast", fr: "Invité", es: "Invitado", ru: "Гость", zh: "访客", ko: "게스트" },
    "پیام‌ها و اتاق‌های اخیر": { en: "Recent Chats & Rooms", ar: "الرسائل والغرف الأخيرة", ja: "最近のチャットとルーム", tr: "Son Sohbetler ve Odalar", de: "Chats & Räume", fr: "Discussions récentes", es: "Chats recientes", ru: "Недавние чаты", zh: "最近消息与房间", ko: "최근 채팅 및 룸" },
    "پشتیبانی ویترین": { en: "Vitrin Support", ar: "دعم فيترين", ja: "Vitrinサポート", tr: "Vitrin Destek", de: "Vitrin Support", fr: "Support Vitrin", es: "Soporte Vitrin", ru: "Поддержка Vitrin", zh: "Vitrin 客服", ko: "Vitrin 고객센터" },
    "اتاق PK شبانه": { en: "Night PK Room", ar: "غرفة PK الليلية", ja: "ナイトPKルーム", tr: "Gece PK Odası", de: "Nacht-PK-Raum", fr: "Salon PK nuit", es: "Sala PK nocturna", ru: "Ночной PK-рум", zh: "夜间 PK 房", ko: "나이트 PK 룸" },
    "باشگاه هدایا": { en: "Gifts Club", ar: "نادي الهدايا", ja: "ギフトクラブ", tr: "Hediye Kulübü", de: "Geschenke-Club", fr: "Club cadeaux", es: "Club de regalos", ru: "Клуб подарков", zh: "礼物俱乐部", ko: "선물 클럽" },
    "آنلاین": { en: "Online", ar: "متصل", ja: "オンライン", tr: "Çevrimiçi", de: "Online", fr: "En ligne", es: "En línea", ru: "Онлайн", zh: "在线", ko: "온라인" },
    "جدید": { en: "new", ar: "جديد", ja: "新着", tr: "yeni", de: "neu", fr: "nouveau", es: "nuevo", ru: "нов.", zh: "新", ko: "신규" },
    "+ آگهی / پست": { en: "+ Ad / Post", ar: "+ إعلان / منشور", ja: "+ 投稿 / 広告", tr: "+ İlan / Gönderi", de: "+ Anzeige", fr: "+ Annonce", es: "+ Anuncio", ru: "+ Объявление", zh: "+ 发布", ko: "+ 게시" },
    "ویترین زنده و فید موبایل": { en: "Live Vitrin & Mobile Feed", ar: "فيترين مباشر وخلاصة الجوال", ja: "Vitrinライブ＆フィード", tr: "Canlı Vitrin Akışı", de: "Live-Vitrin", fr: "Vitrin Live", es: "Vitrin en vivo", ru: "Лента Vitrin", zh: "直播与动态", ko: "라이브 피드" },
    "جستجو در ویترین...": { en: "Search Vitrin...", ar: "ابحث في فيترين...", ja: "Vitrinを検索...", tr: "Vitrin'de ara...", de: "Suchen...", fr: "Rechercher...", es: "Buscar...", ru: "Поиск...", zh: "搜索...", ko: "검색..." },
    "همه": { en: "All", ar: "الكل", ja: "すべて", tr: "Tümü", de: "Alle", fr: "Tout", es: "Todo", ru: "Все", zh: "全部", ko: "전체" },
    "زنده": { en: "Live", ar: "مباشر", ja: "ライブ", tr: "Canlı", de: "Live", fr: "Direct", es: "En vivo", ru: "Эфир", zh: "直播", ko: "라이브" },
    "فروشگاه": { en: "Shop", ar: "المتجر", ja: "ショップ", tr: "Mağaza", de: "Shop", fr: "Boutique", es: "Tienda", ru: "Магазин", zh: "商城", ko: "쇼핑" },
    "خدمات": { en: "Services", ar: "الخدمات", ja: "サービス", tr: "Hizmetler", de: "Dienste", fr: "Services", es: "Servicios", ru: "Услуги", zh: "服务", ko: "서비스" },
    "چالش PK زنده": { en: "Live PK Battle", ar: "تحدي PK مباشر", ja: "ライブPKバトル", tr: "Canlı PK", de: "PK-Duell", fr: "Duel PK", es: "Batalla PK", ru: "PK-битва", zh: "PK 对决", ko: "PK 배틀" },
    "میزبان ۱": { en: "Host 1", ar: "المضيف ١", ja: "ホスト1", tr: "Sunucu 1", de: "Host 1", fr: "Hôte 1", es: "Host 1", ru: "Ведущий 1", zh: "主播 1", ko: "호스트 1" },
    "میزبان ۲": { en: "Host 2", ar: "المضيف ٢", ja: "ホスト2", tr: "Sunucu 2", de: "Host 2", fr: "Hôte 2", es: "Host 2", ru: "Ведущий 2", zh: "主播 2", ko: "호스트 2" },
    "امتیاز": { en: "pts", ar: "نقطة", ja: "pt", tr: "puan", de: "Pkt", fr: "pts", es: "pts", ru: "очк.", zh: "分", ko: "점" },
    "سکه": { en: "Coins", ar: "عملات", ja: "コイン", tr: "Jeton", de: "Münzen", fr: "Pièces", es: "Monedas", ru: "Монеты", zh: "金币", ko: "코인" },
    "گزارش تخلف یا مشکل فنی": { en: "Report Abuse or Bug", ar: "إبلاغ عن مخالفة أو عطل", ja: "通報・不具合", tr: "İhlal / Hata Bildir", de: "Melden", fr: "Signaler", es: "Reportar", ru: "Сообщить", zh: "举报/反馈", ko: "신고/오류" },
    "قوانین، امنیت و حریم خصوصی": { en: "Terms, Security & Privacy", ar: "الشروط والأمان والخصوصية", ja: "規約・プライバシー", tr: "Kurallar ve Gizlilik", de: "AGB & Datenschutz", fr: "Conditions & Confidentialité", es: "Términos y Privacidad", ru: "Правила и приватность", zh: "条款与隐私", ko: "약관·개인정보" },
    "من": { en: "Me", ar: "أنا", ja: "マイ", tr: "Ben", de: "Ich", fr: "Moi", es: "Yo", ru: "Я", zh: "我", ko: "나" },
    "چت": { en: "Chat", ar: "دردشة", ja: "チャット", tr: "Sohbet", de: "Chat", fr: "Chat", es: "Chat", ru: "Чат", zh: "聊天", ko: "채팅" },
    "PK / روم": { en: "PK / Room", ar: "PK / غرفة", ja: "PK / ルーム", tr: "PK / Oda", de: "PK / Raum", fr: "PK / Salon", es: "PK / Sala", ru: "PK / Комната", zh: "PK / 房间", ko: "PK / 룸" },
    "سطح": { en: "Lv.", ar: "مستوى", ja: "Lv.", tr: "Sv.", de: "Lv.", fr: "Niv.", es: "Nv.", ru: "Ур.", zh: "等级", ko: "Lv." }
  };

  const KEYS_BY_LEN = Object.keys(PHRASES).sort((a, b) => b.length - a.length);

  function translateStr(str, lang) {
    if (!str || lang === "fa") return str;
    let out = str;
    for (const k of KEYS_BY_LEN) {
      const val = PHRASES[k][lang];
      if (val && out.includes(k)) {
        out = out.split(k).join(val);
      }
    }
    return out;
  }

  function injectLayoutFixes() {
    if (document.getElementById("vitrinLayoutFixes")) return;
    const style = document.createElement("style");
    style.id = "vitrinLayoutFixes";
    style.textContent = `
      /* رفع برش چیپ‌ها در نوار افقی */
      .vbl-chips, .filter-chips, [class*="chips"], [class*="tabs-row"] {
        overflow-x: auto !important;
        padding-inline: 12px !important;
        scroll-padding-inline: 12px !important;
        scrollbar-width: none;
      }
      .vbl-chips::-webkit-scrollbar, .filter-chips::-webkit-scrollbar { display: none; }

      /* دکمه وسط GALA سه‌بعدی و برجسته */
      #vblBottomDock { position: relative; overflow: visible !important; }
      #vblBottomDock .vbl-gala-3d {
        position: relative;
        transform: translateY(-18px) scale(1.1) !important;
        border-radius: 999px !important;
        padding: 11px 20px !important;
        background: linear-gradient(155deg, #fef08a 0%, #f59e0b 48%, #e11d48 100%) !important;
        color: #090d16 !important;
        font-weight: 900 !important;
        letter-spacing: .4px;
        border: 1.5px solid rgba(255,255,255,.65) !important;
        box-shadow:
          0 12px 26px rgba(245, 158, 11, .52),
          0 5px 0 #7c2d12,
          inset 0 2px 4px rgba(255,255,255,.8) !important;
        z-index: 30;
      }
      #vblBottomDock .vbl-gala-3d:active {
        transform: translateY(-13px) scale(1.03) !important;
        box-shadow: 0 5px 12px rgba(245,158,11,.35), 0 2px 0 #7c2d12 !important;
      }
    `;
    document.head.appendChild(style);

    const dock = document.getElementById("vblBottomDock");
    if (dock) {
      const items = Array.from(dock.querySelectorAll("button,a"));
      const gala = items.find((el) => /gala/i.test(el.textContent || "")) || items[Math.floor(items.length / 2)];
      if (gala) gala.classList.add("vbl-gala-3d");
    }
  }

  let busy = false;
  function applyAll(lang) {
    if (busy) return;
    busy = true;
    try {
      const code = lang || (window.VitrinI18n ? window.VitrinI18n.getLang() : "fa");
      const dir = RTL.has(code) ? "rtl" : "ltr";
      document.documentElement.lang = code;
      document.documentElement.dir = dir;
      if (document.body) document.body.dir = dir;

      const root = document.body || document.documentElement;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const p = node.parentElement;
        if (!p || ["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "SELECT", "OPTION"].includes(p.tagName)) continue;
        if (node.__orig === undefined) node.__orig = node.nodeValue;
        const next = code === "fa" ? node.__orig : translateStr(node.__orig, code);
        if (next !== node.nodeValue) node.nodeValue = next;
      }

      root.querySelectorAll("input[placeholder],textarea[placeholder]").forEach((el) => {
        if (el.dataset.origPh === undefined) el.dataset.origPh = el.placeholder;
        el.placeholder = code === "fa" ? el.dataset.origPh : translateStr(el.dataset.origPh, code);
      });

      injectLayoutFixes();
    } finally {
      setTimeout(() => { busy = false; }, 90);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectLayoutFixes();
    const start = window.VitrinI18n ? window.VitrinI18n.getLang() : "fa";
    applyAll(start);
    setTimeout(() => applyAll(start), 350);
    setTimeout(() => applyAll(start), 900);

    window.addEventListener("vitrin:langchange", (e) => applyAll((e.detail && e.detail.lang) || "fa"));

    document.addEventListener("click", (e) => {
      const t = e.target.closest("button,a");
      if (!t) return;
      const txt = (t.textContent || "").trim();
      if (txt === "EN / FA" || txt === "FA / EN") {
        setTimeout(() => {
          const next = document.documentElement.lang === "fa" ? "en" : "fa";
          if (window.VitrinI18n && window.VitrinI18n.setLang) window.VitrinI18n.setLang(next);
          applyAll(next);
        }, 60);
      } else if (t.closest("#vblBottomDock")) {
        setTimeout(() => applyAll(window.VitrinI18n ? window.VitrinI18n.getLang() : "fa"), 120);
      }
    });

    const obs = new MutationObserver(() => {
      applyAll(window.VitrinI18n ? window.VitrinI18n.getLang() : "fa");
    });
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  });
})();
