(function () {
  if (document.getElementById("vitrinUnicornSplash")) return;

  const VER = "20261220-fix5";
  const splash = document.createElement("div");
  splash.id = "vitrinUnicornSplash";
  splash.style.cssText =
    "position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;background:#090616;transition:opacity .35s ease,visibility .35s ease;";

  const candidates = [
    "./assets/icons/vitrin-splash-custom.jpg",
    "./assets/icons/vitrin-unicorn-splash.svg",
    "./assets/icons/vitrin-logo-1.svg"
  ];
  let idx = 0;

  const img = document.createElement("img");
  img.alt = "Vitrin Live";
  img.style.cssText = "width:min(86vw,360px);max-height:70vh;object-fit:contain;border-radius:22px;box-shadow:0 0 32px rgba(251,191,36,.35);";
  img.onerror = function () {
    idx += 1;
    if (idx < candidates.length) this.src = candidates[idx] + "?v=" + VER;
  };
  img.src = candidates[0] + "?v=" + VER;

  const skip = document.createElement("button");
  skip.type = "button";
  skip.textContent = "رد کردن";
  skip.style.cssText = "padding:8px 20px;border-radius:999px;border:1px solid rgba(253,224,71,.5);background:rgba(255,255,255,.1);color:#fef08a;font-size:13px;cursor:pointer;";

  splash.appendChild(img);
  splash.appendChild(skip);

  const mount = () => {
    if (!document.getElementById("vitrinUnicornSplash") && document.body) {
      document.body.appendChild(splash);
    }
  };
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  const hide = () => {
    splash.style.opacity = "0";
    splash.style.visibility = "hidden";
    setTimeout(() => splash.remove(), 360);
  };
  skip.addEventListener("click", hide);
  window.addEventListener("load", () => setTimeout(hide, 1300));
  setTimeout(hide, 3200);
})();
