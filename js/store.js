(function () {
  const STORAGE_KEY = "vitrin_live_posts_v1";

  const defaultItems = [
    {
      id: "live-demo-1",
      title: "اتاق زنده معرفی محصولات ویژه",
      category: "live",
      price: "رایگان",
      badge: "LIVE",
      description: "پخش زنده و گفتگوی مستقیم با فروشنده",
      media_url: resolveUploadedMediaUrl(item),
      image_url: resolveUploadedMediaUrl(item),
      is_live: true,
      created_at: new Date().toISOString()
    }
  ];

  
function resolveUploadedMediaUrl(item) {
  const candidates = [
    item && item.media_url,
    item && item.image_url,
    window.__VITRIN_LAST_UPLOAD_URL
  ];
  const found = candidates.find((u) => typeof u === "string" && u.trim() && !u.includes("logo.png"));
  return found ? found.trim() : "./assets/logo.png";
}

function loadAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultItems.slice();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : defaultItems.slice();
    } catch (_) {
      return defaultItems.slice();
    }
  }

  function saveAll(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {}
  }

  function addItem(item) {
    const items = loadAll();
    const next = {
      id: item.id || ("post-" + Date.now()),
      title: item.title || "بدون عنوان",
      category: item.category || "shop",
      price: item.price || "",
      badge: item.badge || (item.category === "live" ? "LIVE" : ""),
      description: item.description || "",
      media_url: (() => {
  const u = window.__VITRIN_LAST_UPLOAD_URL || "";
  const cand = [item.media_url, item.image_url, u].find((x) => x && !String(x).endsWith("logo.png"));
  return cand || u || "./assets/logo.png";
})(),
      image_url: (() => {
  const u = window.__VITRIN_LAST_UPLOAD_URL || "";
  const cand = [item.media_url, item.image_url, u].find((x) => x && !String(x).endsWith("logo.png"));
  return cand || u || "./assets/logo.png";
})(),
      is_live: item.category === "live" || Boolean(item.is_live),
      created_at: new Date().toISOString()
    };
    const merged = [next, ...items];
    saveAll(merged);

    if (window.VitrinDB && typeof window.VitrinDB.insertPost === "function") {
      const payload = {
        title: next.title,
        category: next.category,
        price: next.price,
        badge: next.badge,
        description: next.description,
        media_url: next.media_url,
        image_url: next.image_url,
        is_live: next.is_live
      };
      window.VitrinDB.insertPost(payload).then(({ data, error }) => {
        if (error) {
          console.error("Supabase insertPost error:", error);
          return;
        }
        if (data && data.id) {
          const current = loadAll().map((x) => (x.id === next.id ? { ...x, id: data.id } : x));
          saveAll(current);
        }
      });
    }
    return next;
  }

  function resetItems() {
    saveAll(defaultItems.slice());
    return defaultItems.slice();
  }

  async function syncFromCloud() {
    if (!window.VitrinDB || typeof window.VitrinDB.fetchPosts !== "function") {
      return loadAll();
    }
    const { data, error } = await window.VitrinDB.fetchPosts();
    if (error || !Array.isArray(data)) {
      if (error) console.error("Supabase fetchPosts error:", error);
      return loadAll();
    }
    if (data.length) {
      saveAll(data);
      return data;
    }
    return loadAll();
  }

  window.VitrinStore = { loadAll, saveAll, addItem, resetItems, syncFromCloud };
})();
