window.VitrinUI = (function () {
  function pickImg(item) {
    const candidates = [item && item.media_url, item && item.image_url, item && item.image, window.__VITRIN_LAST_UPLOAD_URL];
    const found = candidates.find((u) => typeof u === "string" && u.trim() && !u.includes("logo.png") && !u.startsWith("data:"));
    return found || "./assets/logo.png";
  }

  function showItemDetail(item) {
    const titleEl = document.getElementById("detailModalTitle");
    const bodyEl = document.getElementById("detailModalBody");
    if (!titleEl || !bodyEl || !item) return;

    titleEl.textContent = item.title || "";
    bodyEl.innerHTML = "";

    const img = document.createElement("img");
    img.src = pickImg(item);
    img.alt = item.title || "";
    img.className = "feed-thumb";
    img.style.marginBottom = "10px";

    const meta = document.createElement("p");
    meta.style.color = "#94a3b8";
    meta.style.margin = "0 0 8px";
    meta.textContent = (item.category || "") + " • " + (item.price || "");

    const note = document.createElement("p");
    note.style.margin = "0";
    note.textContent = item.description || item.note || "";

    bodyEl.appendChild(img);
    bodyEl.appendChild(meta);
    bodyEl.appendChild(note);
    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "btn btn-primary";
    shareBtn.style.marginTop = "12px";
    shareBtn.textContent = "اشتراک‌گذاری لینک";
    shareBtn.addEventListener("click", function () {
      if (window.VitrinFeed && typeof window.VitrinFeed.shareRoomLink === "function") {
        window.VitrinFeed.shareRoomLink(item);
      }
    });
    bodyEl.appendChild(shareBtn);

    if (window.VitrinModal) window.VitrinModal.open("detailModal");
  }

  function openCreateModal(onCreated) {
    const titleEl = document.getElementById("detailModalTitle");
    const bodyEl = document.getElementById("detailModalBody");
    if (!titleEl || !bodyEl) return;

    titleEl.textContent = window.VitrinI18n ? window.VitrinI18n.t("createTitle") : "ثبت آیتم جدید";
    bodyEl.innerHTML = `
      <form id="createVitrinForm" style="display:flex;flex-direction:column;gap:10px;">
        <label style="font-size:13px;">عنوان
          <input type="text" name="title" required style="width:100%;margin-top:4px;padding:8px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:#162033;color:#f8fafc;" />
        </label>
        <label style="font-size:13px;">دسته‌بندی
          <select name="category" style="width:100%;margin-top:4px;padding:8px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:#162033;color:#f8fafc;">
            <option value="live">live</option>
            <option value="shop" selected>shop</option>
            <option value="services">services</option>
          </select>
        </label>
        <label style="font-size:13px;">قیمت یا توضیح کوتاه
          <input type="text" name="price" style="width:100%;margin-top:4px;padding:8px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:#162033;color:#f8fafc;" />
        </label>
        <button type="submit" class="btn btn-primary" style="margin-top:4px;">ذخیره در ویترین</button>
      </form>
    `;

    const form = document.getElementById("createVitrinForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const fd = new FormData(form);
        const uploaded =
          fd.get("media_url") ||
          fd.get("image_url") ||
          (form.dataset && form.dataset.uploadedMediaUrl) ||
          window.__VITRIN_LAST_UPLOAD_URL ||
          "./assets/logo.png";

        const created = window.VitrinStore.addItem({
          title: fd.get("title"),
          category: fd.get("category"),
          price: fd.get("price"),
          media_url: uploaded,
          image_url: uploaded
        });

        window.__VITRIN_LAST_UPLOAD_URL = "";
        if (window.VitrinModal) window.VitrinModal.close("detailModal");
        if (typeof onCreated === "function") onCreated(created);
      });
    }

    if (window.VitrinModal) window.VitrinModal.open("detailModal");
  }

  return { showItemDetail, openCreateModal };
})();
