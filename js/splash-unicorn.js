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
    gap: 16px;
    background: radial-gradient(circle at center, #261242 0%, #0a0614 75%);
    transition: opacity 0.5s ease, visibility 0.5s ease;
  `;
  splash.innerHTML = `
    <div style="position:relative; width:180px; height:180px;">
      <img src="./assets/icons/vitrin-unicorn-splash.svg" alt="Vitrin Live" style="width:100%;height:100%;filter:drop-shadow(0 0 26px rgba(244,114,182,0.55));" />
    </div>
    <div style="font-family:system-ui,sans-serif;font-size:24px;font-weight:900;letter-spacing:0.5px;background:linear-gradient(90deg,#fde047,#f4a28c,#ec4899,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">
      Vitrin Live
    </div>
    <div style="font-size:12px;color:#94a3b8;letter-spacing:1px;">LIVELY & VIBRANT</div>
  `;

  if (document.body) {
    document.body.appendChild(splash);
  } else {
    document.addEventListener("DOMContentLoaded", () => document.body.appendChild(splash));
  }

  function hideSplash() {
    splash.style.opacity = "0";
    splash.style.visibility = "hidden";
    setTimeout(() => splash.remove(), 500);
  }

  window.addEventListener("load", () => setTimeout(hideSplash, 1400));
  setTimeout(hideSplash, 2800);
})();
