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
    gap: 14px;
    background: radial-gradient(circle at center, #23103b 0%, #0b0714 70%);
    transition: opacity 0.45s ease, visibility 0.45s ease;
  `;
  splash.innerHTML = `
    <img src="./assets/icons/vitrin-unicorn-splash.svg" alt="Vitrin Live" style="width:168px;height:168px;filter:drop-shadow(0 0 24px rgba(244,114,182,0.5));" />
    <div style="font-family:system-ui,sans-serif;font-size:22px;font-weight:900;background:linear-gradient(90deg,#fde047,#f4a28c,#ec4899,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">
      Vitrin Live
    </div>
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

  window.addEventListener("load", () => setTimeout(hideSplash, 1200));
  setTimeout(hideSplash, 2600);
})();
