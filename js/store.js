window.VitrinStore = (function () {
  const STORAGE_KEY = 'vitrin_live_items_v1';

  const defaultItems = [
    {
      id: 'item-1',
      title: 'اتاق زنده معرفی محصولات ویژه',
      category: 'live',
      price: 'پخش زنده',
      image: './assets/logo.png',
      note: 'گفت‌وگوی زنده و نمایش مستقیم محصولات در ویترین.'
    },
    {
      id: 'item-2',
      title: 'پکیج فروشگاه خانگی و صنایع دستی',
      category: 'shop',
      price: 'موجود',
      image: './assets/logo.png',
      note: 'ارسال سریع و امکان ثبت سفارش مستقیم.'
    },
    {
      id: 'item-3',
      title: 'خدمات طراحی و راه‌اندازی ویترین آنلاین',
      category: 'services',
      price: 'ویژه',
      image: './assets/logo.png',
      note: 'پشتیبانی و سفارشی‌سازی صفحه کسب‌وکار.'
    },
    {
      id: 'item-4',
      title: 'ویترین برگزیده هفته',
      category: 'shop',
      price: 'جدید',
      image: './assets/logo.png',
      note: 'آیتم منتخب نمایش داده شده در شبکه دو ستونه.'
    }
  ];

  function loadAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultItems));
        return defaultItems.slice();
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaultItems.slice();
    } catch (_) {
      return defaultItems.slice();
    }
  }

  function saveAll(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function addItem(item) {
    const items = loadAll();
    const next = {
      id: 'item-' + Date.now(),
      title: (item.title || '').trim(),
      category: item.category || 'shop',
      price: (item.price || '').trim() || 'ویترین',
      image: './assets/logo.png',
      note: (item.note || '').trim() || 'ثبت شده در ویترین زنده'
    };
    items.unshift(next);
    saveAll(items);
    return next;
  }

  function resetItems() {
    saveAll(defaultItems);
    return defaultItems.slice();
  }

  return { loadAll, saveAll, addItem, resetItems };
})();
