(function () {
  const STORAGE_KEY = "vitrin_live_items_v1";
  const defaultItems = [
    {
      id: "live-demo-1",
      title: "اتاق زنده آزمایشی",
      category: "live",
      price: "رایگان",
      badge: "LIVE",
      description: "پخش زنده و گفت‌وگوی مستقیم",
      media_url: "./assets/logo.png",
      image_url: "./assets/logo.png",
      is_live: true,
      created_at: new Date().toISOString()
    }
  ];

  function isRealUrl(u) {
    return typeof u === "string" && u.trim() && !u.includes("logo.png") && !u.startsWith("data:");
  }

  function normalizeItem(raw) {
    const item = raw || {};
    const uploaded = window.__VITRIN_LAST_UPLOAD_URL || "";
    const picked = [item.media_url, item.image_url, item.image, uploaded].find(isRealUrl) || "./assets/logo.png";
    const category = item.category || (item.is_live ? "live" : "shop");
    return {
      id: item.id || ("post-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6)),
      title: String(item.title || "بدون عنوان").trim(),
      category,
      price: String(item.price || "").trim(),
      badge: item.badge || (category === "live" ? "LIVE" : ""),
      description: String(item.description || item.note || "").trim(),
      media_url: picked,
      image_url: picked,
      image: picked,
      is_live: category === "live" || Boolean(item.is_live),
      created_at: item.created_at || new Date().toISOString()
    };
  }

  function loadAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultItems.slice();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || !parsed.length) return defaultItems.slice();
      return parsed.map(normalizeItem);
    } catch (_) {
      return defaultItems.slice();
    }
  }

  function saveAll(items) {
    try {
      const list = Array.isArray(items) ? items.map(normalizeItem) : defaultItems.slice();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function addItem(raw) {
    const next = normalizeItem(raw);
    const current = loadAll().filter((x) => String(x.id) !== String(next.id));
    const merged = [next, ...current];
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
      window.VitrinDB.insertPost(payload).then((res) => {
        const row = res && (res.data || res);
        const err = res && res.error;
        if (err) {
          console.error("Supabase insertPost error:", err);
          return;
        }
        if (row && row.id) {
          const updated = loadAll().map((x) =>
            String(x.id) === String(next.id) ? normalizeItem({ ...x, ...row, id: row.id }) : x
          );
          saveAll(updated);
        }
      }).catch((err) => console.error("Supabase insertPost exception:", err));
    }
    return next;
  }

  async function syncFromCloud() {
    const local = loadAll();
    if (!window.VitrinDB || typeof window.VitrinDB.fetchPosts !== "function") return local;
    try {
      const res = await window.VitrinDB.fetchPosts();
      const rows = res && res.data;
      const err = res && res.error;
      if (err || !Array.isArray(rows) || !rows.length) return local;
      const normalized = rows.map(normalizeItem);
      saveAll(normalized);
      return normalized;
    } catch (err) {
      console.error("Supabase fetchPosts exception:", err);
      return local;
    }
  }

  window.VitrinStore = { loadAll, saveAll, addItem, syncFromCloud };
})();
