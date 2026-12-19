(function () {
  const VER = "20261220-v3";
  try {
    if (localStorage.getItem("vitrin_build_ver") !== VER) {
      localStorage.setItem("vitrin_build_ver", VER);
      if ("caches" in window) {
        caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
      }
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.update()));
      }
    }
  } catch (_) {}

  if (document.getElementById("vitrinUnicornSplash")) return;

  const splash = document.createElement("div");
  splash.id = "vitrinUnicornSplash";
  splash.style.cssText = `
    position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;
    align-items:center;justify-content:center;gap:14px;padding:24px;
    background:#090616;transition:opacity .4s ease,visibility .4s ease;
  `;

  const img = document.createElement("img");
  img.alt = "Vitrin Live Splash";
  img.style.cssText = "width:min(82vw,340px);max-height:68vh;object-fit:contain;border-radius:24px;box-shadow:0 0 36px rgba(251,191,36,.35);";
  img.onerror = function () {
    if (!this.dataset.fb) {
      this.dataset.fb = "1";
      this.src = "./assets/icons/vitrin-logo-1.svg?v=" + VER;
    }
  };
  img.src = "./assets/icons/vitrin-unicorn-splash.jpg?v=" + VER;

  const skip = document.createElement("button");
  skip.type = "button";
  skip.textContent = "رد کردن";
  skip.style.cssText = "padding:7px 18px;border-radius:999px;border:1px solid rgba(253,224,71,.45);background:rgba(255,255,255,.08);color:#fef08a;font-size:13px;cursor:pointer;";

  splash.appendChild(img);
  splash.appendChild(skip);

  const mount = () => { if (!document.getElementById("vitrinUnicornSplash")) document.body.appendChild(splash); };
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);

  const hide = () => {
    splash.style.opacity = "0";
    splash.style.visibility = "hidden";
    setTimeout(() => splash.remove(), 420);
  };
  skip.addEventListener("click", hide);
  window.addEventListener("load", () => setTimeout(hide, 1400));
  setTimeout(hide, 3200);
})();
