window.VitrinFeed = (function () {
  function pickImg(item) {
    const candidates = [item && item.media_url, item && item.image_url, item && item.image, window.__VITRIN_LAST_UPLOAD_URL];
    const found = candidates.find((u) => typeof u === "string" && u.trim() && !u.includes("logo.png") && !u.startsWith("data:"));
    return found || "./assets/logo.png";
  }

  function render(items, options) {
    const grid = document.getElementById("feedGrid");
    if (!grid) return;
    const query = ((options && options.query) || "").trim().toLowerCase();
    const category = (options && options.category) || "all";

    const list = Array.isArray(items) && items.length ? items : (window.VitrinStore ? window.VitrinStore.loadAll() : []);
    const sorted = list.slice().sort((a, b) => {
      const aReal = a.media_url && !String(a.media_url).includes("logo.png") ? 1 : 0;
      const bReal = b.media_url && !String(b.media_url).includes("logo.png") ? 1 : 0;
      return bReal - aReal;
    });
    const filtered = sorted.filter((item) => {
      const cat = item.category || (item.is_live ? "live" : "shop");
      const matchCat = category === "all" || cat === category;
      const hay = ((item.title || "") + " " + (item.description || "") + " " + (item.price || "")).toLowerCase();
      return matchCat && (!query || hay.includes(query));
    });

    grid.innerHTML = "";
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.style.color = "#94a3b8";
      empty.style.gridColumn = "1 / -1";
      empty.textContent = window.VitrinI18n ? window.VitrinI18n.t("noResults") : "موردی با این فیلتر پیدا نشد.";
      grid.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "feed-card";
      card.dataset.postId = String(item.id || "");

      const img = document.createElement("img");
      img.className = "feed-thumb";
      img.src = pickImg(item);
      img.alt = item.title || "";
      img.loading = "lazy";

      const title = document.createElement("h3");
      title.className = "feed-title";
      title.textContent = item.title || "";

      const meta = document.createElement("div");
      meta.className = "feed-meta";

      const catSpan = document.createElement("span");
      catSpan.textContent = item.category || (item.is_live ? "live" : "shop");

      const priceSpan = document.createElement("span");
      priceSpan.textContent = item.price || "";

      meta.appendChild(catSpan);
      meta.appendChild(priceSpan);

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(meta);

      card.addEventListener("click", function () {
        if (window.VitrinUI && typeof window.VitrinUI.showItemDetail === "function") {
          window.VitrinUI.showItemDetail(item);
        }
      });

      grid.appendChild(card);
    });
  }

  
  function shareRoomLink(item) {
    const url = location.origin + "/?room=" + encodeURIComponent(item.id || "");
    const title = item.title || "Vitrin Live";
    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => alert("لینک کپی شد")).catch(() => prompt("لینک:", url));
    } else {
      prompt("لینک:", url);
    }
  }
  window.VitrinFeedExtra = { shareRoomLink };

  return { render, shareRoomLink };
})();
