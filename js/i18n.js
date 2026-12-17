window.VitrinI18n = (function () {
  const dict = {
    fa: {
      appTitle: 'ویترین | Vitrin Live',
      appSubtitle: 'ویترین زنده و فید موبایل',
      toggleLang: 'EN / FA',
      newPost: '+ آگهی / پست',
      searchPlaceholder: 'جستجو در ویترین...',
      catAll: 'همه',
      catLive: 'زنده',
      catShop: 'فروشگاه',
      catServices: 'خدمات',
      ownerTitle: 'پنل مدیریت مالک',
      ownerHint: 'دسترسی سریع مدیریت ویترین برای مالک فعال است.',
      resetData: 'بازنشانی داده‌های نمونه',
      noResults: 'موردی با این فیلتر پیدا نشد.',
      createTitle: 'ثبت آیتم جدید در ویترین',
      fieldTitle: 'عنوان',
      fieldCategory: 'دسته‌بندی',
      fieldPrice: 'قیمت یا توضیح کوتاه',
      submitCreate: 'ذخیره در ویترین',
      close: 'بستن'
    },
    en: {
      appTitle: 'Vitrin Live | ویترین',
      appSubtitle: 'Live Showcase & Mobile Feed',
      toggleLang: 'FA / EN',
      newPost: '+ Post / Listing',
      searchPlaceholder: 'Search Vitrin Live...',
      catAll: 'All',
      catLive: 'Live',
      catShop: 'Shop',
      catServices: 'Services',
      ownerTitle: 'Owner Control Panel',
      ownerHint: 'Quick owner management controls are active.',
      resetData: 'Reset Sample Data',
      noResults: 'No items match your current filter.',
      createTitle: 'Create Vitrin Item',
      fieldTitle: 'Title',
      fieldCategory: 'Category',
      fieldPrice: 'Price or short note',
      submitCreate: 'Save to Vitrin',
      close: 'Close'
    }
  };

  function getLang() {
    const saved = localStorage.getItem('vitrin_lang');
    return saved === 'en' ? 'en' : 'fa';
  }

  function applyLang(lang) {
    const target = lang === 'en' ? 'en' : 'fa';
    localStorage.setItem('vitrin_lang', target);
    document.documentElement.lang = target;
    document.documentElement.dir = target === 'en' ? 'ltr' : 'rtl';

    const t = dict[target];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    const search = document.getElementById('searchInput');
    if (search) search.placeholder = t.searchPlaceholder;

    const catMap = {
      all: t.catAll,
      live: t.catLive,
      shop: t.catShop,
      services: t.catServices
    };
    document.querySelectorAll('#categoryPills .chip').forEach((btn) => {
      const c = btn.getAttribute('data-category');
      if (catMap[c]) btn.textContent = catMap[c];
    });

    const resetBtn = document.getElementById('resetSampleDataBtn');
    if (resetBtn) resetBtn.textContent = t.resetData;
  }

  return {
    getLang,
    applyLang,
    t: function (key) {
      const lang = getLang();
      return (dict[lang] && dict[lang][key]) || key;
    }
  };
})();
