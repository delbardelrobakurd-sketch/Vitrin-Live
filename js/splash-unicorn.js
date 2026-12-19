(function () {
  if (document.getElementById("vitrinUnicornSplash")) return;

  const splash = document.createElement("div");
  splash.id = "vitrinUnicornSplash";
  splash.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 99999;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 18px;
    background: radial-gradient(circle at center, #261242 0%, #0a0614 75%);
    transition: opacity 0.55s ease, visibility 0.55s ease;
  `;
  splash.innerHTML = `
    <div style="position:relative; width:220px; height:220px; animation: unicornFloat 2.8s ease-in-out infinite;">
      <img src="./assets/icons/vitrin-unicorn-splash.svg" alt="Vitrin Live" style="width:100%; height:100%; filter:drop-shadow(0 0 28px rgba(244,114,182,0.6));" />
      <!-- افکت جرقه‌های نوری درخشان -->
      <div style="position:absolute; inset:0; pointer-events:none; animation: sparkleTwinkle 1.8s infinite alternate;">
        <span style="position:absolute; top:20px; left:40px; font-size:20px; color:#fde047; text-shadow:0 0 8px #f59e0b;">✦</span>
        <span style="position:absolute; top:35px; right:35px; font-size:16px; color:#22d3ee; text-shadow:0 0 8px #22d3ee;">✦</span>
        <span style="position:absolute; bottom:40px; left:30px; font-size:18px; color:#f472b6; text-shadow:0 0 8px #ec4899;">✦</span>
        <span style="position:absolute; bottom:30px; right:45px; font-size:16px; color:#c084fc; text-shadow:0 0 8px #a855f7;">✦</span>
      </div>
    </div>
    <div style="font-family:system-ui,sans-serif;font-size:26px;font-weight:900;letter-spacing:0.5px;background:linear-gradient(90deg,#fde047,#f4a28c,#ec4899,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent; text-shadow: 0 4px 12px rgba(236,72,153,0.3);">
      Vitrin Live
    </div>
    <div style="font-size:11px;color:#94a3b8;letter-spacing:1.5px;text-transform:uppercase;">LIVELY & VIBRANT</div>

    <style>
      @keyframes unicornFloat {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-12px) scale(1.02); }
      }
      @keyframes sparkleTwinkle {
        0% { opacity: 0.3; transform: scale(0.9); }
        100% { opacity: 1; transform: scale(1.1); }
      }
    </style>
  `;

  if (document.body) {
    document.body.appendChild(splash);
  } else {
    document.addEventListener("DOMContentLoaded", () => document.body.appendChild(splash));
  }

  function hideSplash() {
    splash.style.opacity = "0";
    splash.style.visibility = "hidden";
    setTimeout(() => splash.remove(), 550);
  }

  window.addEventListener("load", () => setTimeout(hideSplash, 1500));
  setTimeout(hideSplash, 3000);
})();
