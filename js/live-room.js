(function () {
  let activeChannel = null;
  let localStream = null;
  let currentPostId = null;

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else node.setAttribute(k, v);
      });
    }
    (children || []).forEach((c) => c && node.appendChild(c));
    return node;
  }

  function ensureRoomModal() {
    if (document.getElementById("vitrinLiveRoomModal")) return;

    const style = el("style", { id: "vitrinLiveRoomStyle" });
    style.textContent = `
      #vitrinLiveRoomModal .vlr-card { width: min(560px, 96vw); max-height: 90vh; display: flex; flex-direction: column; gap: 10px; }
      #vitrinLiveRoomModal .vlr-stage { position: relative; background: #090d16; border-radius: 14px; overflow: hidden; min-height: 190px; display: flex; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,.12); }
      #vitrinLiveRoomModal video { width: 100%; max-height: 240px; object-fit: cover; display: none; }
      #vitrinLiveRoomModal .vlr-controls { display: flex; flex-wrap: wrap; gap: 6px; }
      #vitrinLiveRoomModal .vlr-chat { flex: 1; min-height: 160px; max-height: 240px; overflow-y: auto; background: rgba(255,255,255,.04); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 6px; }
      #vitrinLiveRoomModal .vlr-msg { font-size: 13px; padding: 6px 10px; border-radius: 10px; background: rgba(255,255,255,.07); }
      #vitrinLiveRoomModal .vlr-gift { background: rgba(245, 158, 11, .18); border: 1px solid rgba(245, 158, 11, .45); }
      #vitrinLiveRoomModal .vlr-form { display: flex; gap: 6px; }
      #vitrinLiveRoomModal .vlr-form input { flex: 1; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,.18); background: #111827; color: #fff; }
      .vlr-enter-btn { margin-top: 8px; width: 100%; padding: 8px 10px; border-radius: 10px; border: 0; background: #f59e0b; color: #111827; font-weight: 700; cursor: pointer; }
    `;
    document.head.appendChild(style);

    const video = el("video", { id: "vlrVideo", autoplay: "true", playsinline: "true", muted: "true" });
    const stagePlaceholder = el("div", { id: "vlrCoverWrap", style: "text-align:center;padding:16px;" });
    const coverImg = el("img", { id: "vlrCoverImg", src: "./assets/logo.png", alt: "Live", style: "max-height:150px;border-radius:10px;" });
    const stageStatus = el("div", { id: "vlrStatus", style: "font-size:12px;opacity:.8;margin-top:6px;", text: "اتاق زنده آماده است" });
    stagePlaceholder.append(coverImg, stageStatus);

    const camBtn = el("button", { type: "button", class: "btn btn-ghost", id: "vlrCamBtn", text: "دوربین/میکروفون" });
    const giftRose = el("button", { type: "button", class: "btn btn-ghost", "data-gift": "🌹 گل رز", text: "🌹" });
    const giftHeart = el("button", { type: "button", class: "btn btn-ghost", "data-gift": "❤️ قلب طلایی", text: "❤️" });
    const giftGem = el("button", { type: "button", class: "btn btn-ghost", "data-gift": "💎 الماس", text: "💎" });

    const chatBox = el("div", { id: "vlrChatBox", class: "vlr-chat" });
    const senderInput = el("input", { id: "vlrSender", type: "text", placeholder: "نام شما", style: "max-width:110px;" });
    const msgInput = el("input", { id: "vlrMsgInput", type: "text", placeholder: "پیام زنده بنویسید..." });
    const sendBtn = el("button", { type: "submit", class: "btn btn-primary", text: "ارسال" });
    const form = el("form", { id: "vlrForm", class: "vlr-form" }, [senderInput, msgInput, sendBtn]);

    const closeBtn = el("button", {
      type: "button",
      class: "modal-close",
      id: "vlrCloseBtn",
      "aria-label": "بستن",
      text: "×"
    });
    const titleEl = el("h2", { id: "vlrTitle", class: "modal-title", text: "اتاق زنده" });
    const header = el("div", { class: "modal-header" }, [titleEl, closeBtn]);

    const card = el("div", { class: "modal-card vlr-card" }, [
      header,
      el("div", { class: "vlr-stage" }, [video, stagePlaceholder]),
      el("div", { class: "vlr-controls" }, [camBtn, giftRose, giftHeart, giftGem]),
      chatBox,
      form
    ]);

    const backdrop = el("div", {
      id: "vitrinLiveRoomModal",
      class: "modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      hidden: "true"
    }, [card]);

    document.body.appendChild(backdrop);

    function closeRoom() {
      if (activeChannel && window.VitrinDB && window.VitrinDB.client) {
        window.VitrinDB.client.removeChannel(activeChannel);
        activeChannel = null;
      }
      if (localStream) {
        localStream.getTracks().forEach((t) => t.stop());
        localStream = null;
      }
      video.srcObject = null;
      video.style.display = "none";
      stagePlaceholder.style.display = "block";
      backdrop.hidden = true;
      backdrop.classList.remove("is-open");
      document.body.classList.remove("modal-open");
    }

    closeBtn.addEventListener("click", closeRoom);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeRoom(); });

    camBtn.addEventListener("click", async () => {
      if (localStream) {
        localStream.getTracks().forEach((t) => t.stop());
        localStream = null;
        video.srcObject = null;
        video.style.display = "none";
        stagePlaceholder.style.display = "block";
        stageStatus.textContent = "دوربین خاموش شد";
        return;
      }
      try {
        localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        video.srcObject = localStream;
        video.style.display = "block";
        stagePlaceholder.style.display = "none";
      } catch (err) {
        stageStatus.textContent = "دسترسی دوربین/میکروفون رد شد یا در دسترس نیست";
      }
    });

    async function sendGiftOrMsg(giftLabel) {
      const cleanGift = giftLabel || "Gift"; const text = giftLabel ? `Sent gift: ${cleanGift}` : msgInput.value.trim();
      if (!text || !currentPostId || !window.VitrinDB) return;
      const sender = senderInput.value.trim() || "بیننده";
      if (!giftLabel) msgInput.value = "";
      const { error } = await window.VitrinDB.sendRoomMessage(currentPostId, text, sender, giftLabel);
      if (error) { console.error("sendRoomMessage error:", error); appendMessage({ id: "err-" + Date.now(), sender: "System", body: "Error: " + (error.message || error.code || "insert failed") }); return; }
    }

    [giftRose, giftHeart, giftGem].forEach((btn) => {
      btn.addEventListener("click", () => sendGiftOrMsg(btn.getAttribute("data-gift")));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendGiftOrMsg(null);
    });
  }

  function appendMessage(msg) {
    const box = document.getElementById("vlrChatBox");
    if (!box || !msg) return;
    if (msg.id && box.querySelector(`[data-msg-id="${msg.id}"]`)) return;
    const item = el("div", {
      class: `vlr-msg ${msg.gift_label ? "vlr-gift" : ""}`,
      "data-msg-id": msg.id || ""
    });
    item.textContent = `${msg.sender || "مهمان"}: ${msg.body}`;
    box.appendChild(item);
    box.scrollTop = box.scrollHeight;
  }

  async function openRoom(post) {
    ensureRoomModal();
    currentPostId = post.id;
    const backdrop = document.getElementById("vitrinLiveRoomModal");
    const titleEl = document.getElementById("vlrTitle");
    const coverImg = document.getElementById("vlrCoverImg");
    const chatBox = document.getElementById("vlrChatBox");

    titleEl.textContent = `اتاق زنده: ${post.title || "بدون عنوان"}`;
    coverImg.src = post.media_url || post.image_url || "./assets/logo.png";
    chatBox.innerHTML = "";

    backdrop.hidden = false;
    backdrop.classList.add("is-open");
    document.body.classList.add("modal-open");

    if (activeChannel && window.VitrinDB && window.VitrinDB.client) {
      window.VitrinDB.client.removeChannel(activeChannel);
      activeChannel = null;
    }

    if (window.VitrinDB) {
      const { data } = await window.VitrinDB.fetchRoomMessages(post.id);
      (data || []).forEach(appendMessage);
      activeChannel = window.VitrinDB.subscribeRoomMessages(post.id, appendMessage);
    }
  }

  function decorateLiveCards() {
    const grid = document.getElementById("feedGrid");
    const items = window.VitrinStore && window.VitrinStore.loadAll ? window.VitrinStore.loadAll() : [];
    if (!grid || !items.length) return;
    const cards = Array.from(grid.children);
    cards.forEach((card, idx) => {
      const post = items[idx];
      if (!post || post.category !== "live") return;
      if (card.querySelector(".vlr-enter-btn")) return;
      const btn = el("button", {
        type: "button",
        class: "vlr-enter-btn",
        text: "ورود به اتاق زنده"
      });
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openRoom(post);
      });
      card.appendChild(btn);
    });
  }

  // پشتیبانی از آپلود عکس در فرم ثبت آگهی (اگر input[type=file] داخل مودال وجود داشته باشد)
  document.addEventListener("change", async (e) => {
    const input = e.target;
    if (!(input instanceof HTMLInputElement) || input.type !== "file" || !input.files || !input.files[0]) return;
    if (!window.VitrinDB || typeof window.VitrinDB.uploadPostMedia !== "function") return;
    const { url, error } = await window.VitrinDB.uploadPostMedia(input.files[0]);
    if (error) {
      console.error("uploadPostMedia error:", error);
      return;
    }
    const form = input.closest("form");
    const urlField = form && form.querySelector('input[name="media_url"], input[name="image_url"], #mediaUrlInput');
    if (urlField && url) urlField.value = url;
  });

  window.VitrinLiveRoom = { openRoom, decorateLiveCards };

  const observer = new MutationObserver(() => decorateLiveCards());
  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("feedGrid");
    if (grid) observer.observe(grid, { childList: true });
    setTimeout(decorateLiveCards, 300);
  });
})();
