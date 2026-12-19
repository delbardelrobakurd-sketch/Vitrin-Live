(function () {
  if (document.getElementById("vitrinBigoVibeStyle")) return;
  const s = document.createElement("style");
  s.id = "vitrinBigoVibeStyle";
  s.textContent = `
    :root {
      --gold: #fbbf24;
      --rose-gold: #f4a28c;
      --pink: #f472b6;
      --peach: #fb923c;
      --lilac: #c084fc;
    }
    body {
      background:
        radial-gradient(circle at 12% 0%, rgba(244, 114, 182, 0.20), transparent 36%),
        radial-gradient(circle at 88% 8%, rgba(192, 132, 252, 0.20), transparent 36%),
        radial-gradient(circle at 50% 100%, rgba(251, 191, 36, 0.14), transparent 45%),
        #0b0714 !important;
    }
    .vbl-panel, .card, [class*="card"] {
      background: linear-gradient(160deg, rgba(33, 20, 48, 0.94), rgba(17, 11, 29, 0.96)) !important;
      border-color: rgba(244, 162, 140, 0.34) !important;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.36) !important;
    }
    .btn-primary {
      background: linear-gradient(135deg, #fde047, #f4a28c 52%, #ec4899) !important;
      color: #16091f !important;
      font-weight: 800 !important;
      box-shadow: 0 8px 20px rgba(236, 72, 153, 0.32) !important;
    }
    #vblBottomDock {
      background: rgba(18, 11, 30, 0.96) !important;
      backdrop-filter: blur(14px);
      border-top: 1px solid rgba(251, 191, 36, 0.32) !important;
      overflow: visible !important;
    }
    #vblBottomDock .vbl-gala-3d,
    #vblBottomDock [data-view="gala"] {
      transform: translateY(-18px) scale(1.12) !important;
      background: linear-gradient(145deg, #fef08a, #f4a28c 45%, #ec4899 80%, #a855f7) !important;
      color: #14081d !important;
      box-shadow: 0 12px 26px rgba(236, 72, 153, 0.5), 0 5px 0 #701a75 !important;
    }
  `;
  document.head.appendChild(s);
})();
