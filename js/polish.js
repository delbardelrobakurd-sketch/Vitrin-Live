(function () {
  function showFloatingGift(giftLabel) {
    const modal = document.getElementById("vitrinLiveRoomModal");
    if (!modal || modal.hidden) return;
    const stage = modal.querySelector(".vlr-stage");
    if (!stage) return;

    const tag = document.createElement("div");
    tag.textContent = giftLabel || "🎁";
    tag.style.cssText = [
      "position:absolute",
      "bottom:18px",
      "left:50%",
      "transform:translateX(-50%)",
      "font-size:32px",
      "pointer-events:none",
      "z-index:20",
      "transition:transform 1.1s ease-out,opacity 1.1s ease-out",
      "text-shadow:0 6px 18px rgba(0,0,0,.65)"
    ].join(";");
    stage.appendChild(tag);

    requestAnimationFrame(() => {
      tag.style.transform = "translate(-50%,-115px) scale(1.25)";
      tag.style.opacity = "0";
    });
    setTimeout(() => tag.remove(), 1200);
  }

  function getPostMedia(post) {
    if (!post) return "";
    return post.media_url || post.image_url || post.mediaUrl || "";
  }

  function applyCardMedia() {
    const grid = document.getElementById("feedGrid");
    const items = window.VitrinStore && window.VitrinStore.loadAll ? window.VitrinStore.loadAll() : [];
    if (!grid || !items.length) return;
    const byId = new Map(items.map((x) => [String(x.id), x]));

    Array.from(grid.children).forEach((card, idx) => {
      const post = (card.dataset && card.dataset.postId && byId.get(String(card.dataset.postId))) || items[idx];
      const url = getPostMedia(post);
      if (!url || url.startsWith("./assets/logo.png")) return;
      const img = card.querySelector("img");
      if (img && img.src !== url) img.src = url;
    });
  }

  function syncCreatePayloadMedia() {
    document.addEventListener("submit", (e) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement)) return;
      const uploaded = form.dataset && form.dataset.uploadedMediaUrl;
      if (!uploaded) return;
      let hidden = form.querySelector('input[name="media_url"]');
      if (!hidden) {
        hidden = document.createElement("input");
        hidden.type = "hidden";
        hidden.name = "media_url";
        form.appendChild(hidden);
      }
      hidden.value = uploaded;
    }, true);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest && e.target.closest(".vlr-gift-btn");
    if (btn) showFloatingGift(btn.getAttribute("data-gift"));
  });

  document.addEventListener("DOMContentLoaded", () => {
    syncCreatePayloadMedia();
    setTimeout(applyCardMedia, 300);
     function syncDetailModalMedia() {
       const url = window.__VITRIN_LAST_UPLOAD_URL;
       if (!url) return;
       document.querySelectorAll(".modal-backdrop.is-open img, #detailModal img").forEach((img) => {
         if (img.id !== "vlrCoverImg" && img.src.includes("logo.png")) img.src = url;
       });
     }
     new MutationObserver(syncDetailModalMedia).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["class"] });
    const grid = document.getElementById("feedGrid");
    if (grid) new MutationObserver(applyCardMedia).observe(grid, { childList: true, subtree: true });
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  });
})();
