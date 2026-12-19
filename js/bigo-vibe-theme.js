(function () {
  if (document.getElementById("vitrinBigoVibeStyle")) return;
  const style = document.createElement("style");
  style.id = "vitrinBigoVibeStyle";
  style.textContent = `
    :root {
      --v-bg: #070c16;
      --v-surface: #0f172a;
      --v-gold: #fbbf24;
      --v-cyan: #22d3ee;
      --v-rose: #fb7185;
    }
    body {
      background:
        radial-gradient(circle at 15% 0%, rgba(251, 191, 36, 0.14), transparent 36%),
        radial-gradient(circle at 85% 8%, rgba(34, 211, 238, 0.13), transparent 34%),
        var(--v-bg) !important;
    }
    .vbl-panel, .card, [class*="card"] {
      border-color: rgba(251, 191, 36, 0.2) !important;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.32) !important;
    }
    .btn-primary {
      background: linear-gradient(135deg, #fde047, #f59e0b) !important;
      color: #090d16 !important;
      font-weight: 800 !important;
      box-shadow: 0 6px 18px rgba(245, 158, 11, 0.32) !important;
    }
    #vblBottomDock {
      background: rgba(9, 15, 29, 0.94) !important;
      backdrop-filter: blur(12px);
      border-top: 1px solid rgba(251, 191, 36, 0.25) !important;
    }
  `;
  document.head.appendChild(style);
})();
