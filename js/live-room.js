(function () {
  const NAME_KEY = "vitrin_live_sender_name_v1";
  let activeChannel = null;
  let localStream = null;
  let currentPostId = null;

  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  let giftCooldown = false;
  let roomMessages = [];

  const GIFT_DEFS = [
    { key: "rose", emoji: "\uD83C\uDF39", label: "\u06AF\u0644 \u0631\u0632" },
    { key: "heart", emoji: "\u2764\uFE0F", label: "\u0642\u0644\u0628 \u0637\u0644\u0627\u06CC\u06CC" },
    { key: "gem", emoji: "\uD83D\uDC8E", label: "\u0627\u0644\u0645\u0627\u0633" }
  ];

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

  function ensureStyles() {
    if (document.getElementById("vitrinLiveRoomStyle")) return;
    const style = el("style", { id: "vitrinLiveRoomStyle" });
    style.textContent = `
      #vitrinLiveRoomModal .vlr-card {
        width: min(580px, 96vw);
        max-height: 92vh;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow-y: auto;
      }
      #vitrinLiveRoomModal .vlr-stats {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      #vitrinLiveRoomModal .vlr-badge {
        font-size: 12px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(245, 158, 11, 0.14);
        border: 1px solid rgba(245, 158, 11, 0.35);
        color: #fef3c7;
        font-weight: 600;
      }
      #vitrinLiveRoomModal .vlr-stage {
        position: relative;
        background: #090d16;
        border-radius: 14px;
        overflow: hidden;
        min-height: 185px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid rgba(255, 255, 255, 0.12);
      }
      #vitrinLiveRoomModal video {
        width: 100%;
        max-height: 240px;
        object-fit: cover;
        display: none;
      }
      #vitrinLiveRoomModal .vlr-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      #vitrinLiveRoomModal .vlr-gift-btn.is-cooling {
        opacity: 0.55;
        pointer-events: none;
      }
      #vitrinLiveRoomModal .vlr-chat {
        flex: 1;
        min-height: 150px;
        max-height: 230px;
        overflow-y: auto;
        background: rgba(255, 255, 255, 0.04);
        border-radius: 12px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      #vitrinLiveRoomModal .vlr-msg {
        font-size: 13px;
        padding: 7px 11px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.07);
        line-height: 1.5;
        word-break: break-word;
      }
      #vitrinLiveRoomModal .vlr-gift {
        background: rgba(245, 158, 11, 0.18);
        border: 1px solid rgba(245, 158, 11, 0.45);
      }
      #vitrinLiveRoomModal .vlr-err {
        background: rgba(239, 68, 68, 0.18);
        border: 1px solid rgba(239, 68, 68, 0.45);
        color: #fecaca;
      }
      #vitrinLiveRoomModal .vlr-form {
        display: grid;
        grid-template-columns: minmax(90px, 120px) 1fr auto;
        gap: 6px;
        align-items: stretch;
      }
      @media (max-width: 460px) {
        #vitrinLiveRoomModal .vlr-form {
          grid-template-columns: 1fr auto;
        }
        #vitrinLiveRoomModal #vlrSender {
          grid-column: 1 / -1;
        }
      }
      #vitrinLiveRoomModal .vlr-form input {
        min-width: 0;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: #111827;
        color: #fff;
      }
      #vitrinLiveRoomModal .vlr-send-btn {
        white-space: nowrap;
        padding: 10px 14px;
      }
      .vlr-enter-btn {
        margin-top: 8px;
        width: 100%;
        padding: 9px 12px;
        border-radius: 10px;
        border: 0;
        background: #f59e0b;
        color: #111827;
        font-weight: 700;
        cursor: pointer;
      }
      .vlr-upload-box {
        margin-top: 10px;
        padding: 10px;
        border-radius: 12px;
        border: 1px dashed rgba(245, 158, 11, 0.45);
        background: rgba(255, 255, 255, 0.03);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .vlr-upload-preview {
        max-height: 140px;
        width: 100%;
        object-fit: cover;
        border-radius: 10px;
        display: none;
      }
    `;
    document.head.appendChild(style);
  }

  function updateGiftStats() {
    const statsEl = document.getElementById("vlrStats");
    if (!statsEl) return;

    let rose = 0;
    let heart = 0;
    let gem = 0;
    let totalGifts = 0;

    roomMessages.forEach((m) => {
      const g = String(m.gift_label || "");
      if (!g) return;
      totalGifts += 1;
      if (g.includes("\uD83C\uDF39") || g.includes("\u06AF\u0644")) rose += 1;
      else if (g.includes("\u2764") || g.includes("\u0642\u0644\u0628")) heart += 1;
      else if (g.includes("\uD83D\uDC8E") || g.includes("\u0627\u0644\u0645\u0627\u0633")) gem += 1;
    });

    statsEl.innerHTML = "";
    [
      `\u0645\u062C\u0645\u0648\u0639 \u0647\u062F\u0627\u06CC\u0627: ${totalGifts}`,
      `\uD83C\uDF39 ${rose}`,
      `\u2764\uFE0F ${heart}`,
      `\uD83D\uDC8E ${gem}`,
      `\u067E\u06CC\u0627\u0645\u200C\u0647\u0627: ${roomMessages.length}`
    ].forEach((txt) => statsEl.appendChild(el("span", { class: "vlr-badge", text: txt })));
  }

  function ensureRoomModal() {
    ensureStyles();
    if (document.getElementById("vitrinLiveRoomModal")) return;

    const video = el("video", { id: "vlrVideo", autoplay: "true", playsinline: "true", muted: "true" });
    const coverImg = el("img", { id: "vlrCoverImg", src: "./assets/logo.png", alt: "Live", style: "max-height:150px;border-radius:10px;" });
    const stageStatus = el("div", {
      id: "vlrStatus",
      style: "font-size:12px;opacity:.85;margin-top:6px;",
      text: "\u0627\u062A\u0627\u0642 \u0632\u0646\u062F\u0647 \u0622\u0645\u0627\u062F\u0647 \u0627\u0633\u062A"
    });
    const stagePlaceholder = el("div", { id: "vlrCoverWrap", style: "text-align:center;padding:16px;" }, [coverImg, stageStatus]);

    const camBtn = el("button", {
      type: "button",
      class: "btn btn-ghost",
      id: "vlrCamBtn",
      text: "\u062F\u0648\u0631\u0628\u06CC\u0646/\u0645\u06CC\u06A9\u0631\u0648\u0641\u0648\u0646"
    });

    const giftButtons = GIFT_DEFS.map((g) => {
      const val = `${g.emoji} ${g.label}`;
      return el("button", {
        type: "button",
        class: "btn btn-ghost vlr-gift-btn",
        "data-gift": val,
        title: val,
        text: g.emoji
      });
    });

    const statsBar = el("div", { id: "vlrStats", class: "vlr-stats" });
    const chatBox = el("div", { id: "vlrChatBox", class: "vlr-chat" });

    const savedName = (() => {
      try { return localStorage.getItem(NAME_KEY) || ""; } catch (_) { return ""; }
    })();

    const senderInput = el("input", {
      id: "vlrSender",
      type: "text",
      placeholder: "\u0646\u0627\u0645 \u0634\u0645\u0627",
      value: savedName
    });
    const msgInput = el("input", {
      id: "vlrMsgInput",
      type: "text",
      placeholder: "\u067E\u06CC\u0627\u0645 \u0632\u0646\u062F\u0647 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F..."
    });
    const sendBtn = el("button", {
      type: "submit",
      class: "btn btn-primary vlr-send-btn",
      text: "\u0627\u0631\u0633\u0627\u0644"
    });
    const form = el("form", { id: "vlrForm", class: "vlr-form" }, [senderInput, msgInput, sendBtn]);

    const closeBtn = el("button", {
      type: "button",
      class: "modal-close",
      id: "vlrCloseBtn",
      "aria-label": "\u0628\u0633\u062A\u0646",
      text: "\u00D7"
    });
    const titleEl = el("h2", { id: "vlrTitle", class: "modal-title", text: "\u0627\u062A\u0627\u0642 \u0632\u0646\u062F\u0647" });
    const header = el("div", { class: "modal-header" }, [titleEl, closeBtn]);

    const card = el("div", { class: "modal-card vlr-card" }, [
      header,
      statsBar,
      el("div", { class: "vlr-stage" }, [video, stagePlaceholder]),
      el("div", { class: "vlr-controls" }, [camBtn, ...giftButtons]),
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
        stageStatus.textContent = "\u062F\u0648\u0631\u0628\u06CC\u0646 \u062E\u0627\u0645\u0648\u0634 \u0634\u062F";
        return;
      }
      try {
        localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        video.srcObject = localStream;
        video.style.display = "block";
        stagePlaceholder.style.display = "none";
      } catch (_) {
        stageStatus.textContent = "\u062F\u0633\u062A\u0631\u0633\u06CC \u062F\u0648\u0631\u0628\u06CC\u0646/\u0645\u06CC\u06A9\u0631\u0648\u0641\u0648\u0646 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A";
      }
    });

    function setGiftCooling(active) {
      giftCooldown = active;
      giftButtons.forEach((b) => b.classList.toggle("is-cooling", active));
    }

    async function sendGiftOrMsg(giftLabel) {
      if (!currentPostId || !window.VitrinDB) return;
      if (!UUID_RE.test(String(currentPostId))) {
        appendMessage({ id: "err-" + Date.now(), sender: "System", body: "Error: این پست هنوز در دیتابیس ثبت نشده است؛ چند ثانیه صبر کنید یا صفحه را رفرش کنید.", isError: true });
        return;
      }
      const sender = (senderInput.value || "").trim() || "\u0628\u06CC\u0646\u0646\u062F\u0647";
      try { localStorage.setItem(NAME_KEY, sender); } catch (_) {}

      if (giftLabel) {
        if (giftCooldown) return;
        setGiftCooling(true);
        setTimeout(() => setGiftCooling(false), 1000);
        const body = `\u0647\u062F\u06CC\u0647 \u0627\u0631\u0633\u0627\u0644 \u06A9\u0631\u062F: ${giftLabel}`;
        const { error } = await window.VitrinDB.sendRoomMessage(currentPostId, body, sender, giftLabel);
        if (error) {
          appendMessage({
            id: "err-" + Date.now(),
            sender: "System",
            body: "Error: " + (error.message || error.code || "gift failed"),
            isError: true
          });
        }
        return;
      }

      const text = (msgInput.value || "").trim();
      if (!text) return;
      msgInput.value = "";
      const { error } = await window.VitrinDB.sendRoomMessage(currentPostId, text, sender, null);
      if (error) {
        appendMessage({
          id: "err-" + Date.now(),
          sender: "System",
          body: "Error: " + (error.message || error.code || "message failed"),
          isError: true
        });
      }
    }

    giftButtons.forEach((btn) => {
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

    if (!msg.isError) {
      const exists = msg.id && roomMessages.some((m) => m.id === msg.id);
      if (!exists) roomMessages.push(msg);
      updateGiftStats();
    }

    const cls = ["vlr-msg"];
    if (msg.gift_label) cls.push("vlr-gift");
    if (msg.isError) cls.push("vlr-err");

    const item = el("div", {
      class: cls.join(" "),
      "data-msg-id": msg.id || ""
    });
    item.textContent = `${msg.sender || "\u0645\u0647\u0645\u0627\u0646"}: ${msg.body}`;
    box.appendChild(item);
    box.scrollTop = box.scrollHeight;
  }

  async function openRoom(post) {
    ensureRoomModal();
    currentPostId = post.id;
    roomMessages = [];
    updateGiftStats();

    const backdrop = document.getElementById("vitrinLiveRoomModal");
    const titleEl = document.getElementById("vlrTitle");
    const coverImg = document.getElementById("vlrCoverImg");
    const chatBox = document.getElementById("vlrChatBox");

    titleEl.textContent = `\u0627\u062A\u0627\u0642 \u0632\u0646\u062F\u0647: ${post.title || "\u0628\u062F\u0648\u0646 \u0639\u0646\u0648\u0627\u0646"}`;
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
    const byId = new Map(items.map((x) => [String(x.id), x]));

    Array.from(grid.children).forEach((card, idx) => {
      const post = (card.dataset && card.dataset.postId && byId.get(String(card.dataset.postId))) || items[idx];
      if (!post || post.category !== "live") return;
      if (card.querySelector(".vlr-enter-btn")) return;
      const btn = el("button", {
        type: "button",
        class: "vlr-enter-btn",
        text: "\u0648\u0631\u0648\u062F \u0628\u0647 \u0627\u062A\u0627\u0642 \u0632\u0646\u062F\u0647"
      });
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openRoom(post);
      });
      card.appendChild(btn);
    });
  }

  function enhanceCreateModalUpload() {
    ensureStyles();
    const modal = document.querySelector("#createModal, [data-modal='create'], .modal-backdrop:not(#vitrinLiveRoomModal)");
    const form = modal && modal.querySelector("form");
    if (!form || form.querySelector("#vlrMediaFileInput")) return;

    const urlInput = form.querySelector('input[name="media_url"], input[name="image_url"], #mediaUrlInput, input[type="url"]');
    const fileInput = el("input", {
      id: "vlrMediaFileInput",
      type: "file",
      accept: "image/*"
    });
    const statusText = el("div", {
      id: "vlrUploadStatus",
      style: "font-size:12px;opacity:.85;",
      text: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0639\u06A9\u0633 \u0622\u06AF\u0647\u06CC / \u06A9\u0627\u0648\u0631 \u0627\u062A\u0627\u0642 \u0632\u0646\u062F\u0647 (Supabase Storage)"
    });
    const previewImg = el("img", {
      id: "vlrUploadPreview",
      class: "vlr-upload-preview",
      alt: "Preview"
    });

    const box = el("div", { class: "vlr-upload-box" }, [statusText, fileInput, previewImg]);

    fileInput.addEventListener("change", async () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (!window.VitrinDB || typeof window.VitrinDB.uploadPostMedia !== "function") {
        statusText.textContent = "Supabase Storage در دسترس نیست";
        return;
      }
      statusText.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u0622\u067E\u0644\u0648\u062F \u0639\u06A9\u0633...";
      const { url, error } = await window.VitrinDB.uploadPostMedia(file);
      if (error || !url) {
        statusText.textContent = "\u062E\u0637\u0627 \u062F\u0631 \u0622\u067E\u0644\u0648\u062F: " + ((error && error.message) || "upload failed");
        return;
      }
      if (urlInput) {
        urlInput.value = url;
        urlInput.dispatchEvent(new Event("input", { bubbles: true }));
      }
      form.dataset.uploadedMediaUrl = url; window.__VITRIN_LAST_UPLOAD_URL = url;
      previewImg.src = url;
      previewImg.style.display = "block";
      statusText.textContent = "\u0639\u06A9\u0633 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0622\u067E\u0644\u0648\u062F \u0634\u062F";
    });

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) form.insertBefore(box, submitBtn);
    else form.appendChild(box);
  }

  window.VitrinLiveRoom = { openRoom, decorateLiveCards, enhanceCreateModalUpload };

  const observer = new MutationObserver(() => {
    decorateLiveCards();
    enhanceCreateModalUpload();
  });

  document.addEventListener("DOMContentLoaded", () => {
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => {
      decorateLiveCards();
      enhanceCreateModalUpload();
    }, 300);
  });
})();
