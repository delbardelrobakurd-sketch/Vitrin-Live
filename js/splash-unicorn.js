(function () {
  const BUILD_VER = "20261220-purge";
  try {
    if (localStorage.getItem("vitrin_build_ver") !== BUILD_VER) {
      localStorage.setItem("vitrin_build_ver", BUILD_VER);
      if ("caches" in window) {
        caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
      }
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
          regs.forEach((r) => r.update());
        });
      }
    }
  } catch (_) {}

  if (document.getElementById("vitrinUnicornSplash")) return;

  const splash = document.createElement("div");
  splash.id = "vitrinUnicornSplash";
  splash.style.cssText = `
    position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;
    align-items:center;justify-content:center;gap:14px;
    background:radial-gradient(circle at center,#2a1046 0%,#090512 75%);
    transition:opacity .45s ease,visibility .45s ease;
  `;
  splash.innerHTML = `
    <img src="./assets/icons/vitrin-unicorn-splash.svg?v=${BUILD_VER}" alt="Vitrin Live" style="width:190px;height:190px;filter:drop-shadow(0 0 24px rgba(244,114,182,.55));" />
    <div style="font-family:system-ui,sans-serif;font-size:24px;font-weight:900;background:linear-gradient(90deg,#fde047,#f4a28c,#ec4899,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Vitrin Live</div>
    <button id="vitrinSplashSkip" type="button" style="margin-top:6px;padding:6px 14px;border-radius:999px;border:1px solid rgba(253,224,71,.4);background:rgba(255,255,255,.08);color:#fde68a;font-size:12px;cursor:pointer;">رد کردن</button>
  `;

  const mount = () => { if (!document.getElementById("vitrinUnicornSplash")) document.body.appendChild(splash); };
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);

  const hide = () => {
    splash.style.opacity = "0";
    splash.style.visibility = "hidden";
    setTimeout(() => splash.remove(), 480);
  };
  splash.addEventListener("click", (e) => { if (e.target.id === "vitrinSplashSkip") hide(); });
  window.addEventListener("load", () => setTimeout(hide, 1100));
  setTimeout(hide, 2400);
})();
