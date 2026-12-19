(function () {
  const LOGO_SRC = "./assets/icons/vitrin-logo-1.svg";

  function applyLogo1() {
    document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((el) => {
      el.href = LOGO_SRC;
    });

    const headerLogo = document.querySelector("#vitrinHeaderLogo, .vitrin-logo, .brand-logo, header img");
    if (headerLogo && headerLogo.tagName === "IMG") {
      headerLogo.src = LOGO_SRC;
    }

    if (!document.getElementById("vitrinLogo1Style")) {
      const st = document.createElement("style");
      st.id = "vitrinLogo1Style";
      st.textContent = `
        .vbl-logo-1-wrap {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: conic-gradient(#fde047, #f4a28c, #ec4899, #c084fc, #fde047);
          padding: 2.5px;
          box-shadow: 0 0 18px rgba(244, 114, 182, 0.45);
          animation: vblLogoSpin 7s linear infinite;
        }
        .vbl-logo-1-wrap img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          animation: vblLogoCounter 7s linear infinite;
        }
        @keyframes vblLogoSpin { to { transform: rotate(360deg); } }
        @keyframes vblLogoCounter { to { transform: rotate(-360deg); } }
      `;
      document.head.appendChild(st);
    }

    const brandBox = document.querySelector(".vitrin-brand-icon, #vblBrandIcon");
    if (brandBox && !brandBox.dataset.logo1Applied) {
      brandBox.dataset.logo1Applied = "1";
      brandBox.innerHTML = `<span class="vbl-logo-1-wrap"><img src="${LOGO_SRC}" alt="Vitrin Live Logo 1"></span>`;
    }
  }

  document.addEventListener("DOMContentLoaded", applyLogo1);
  setTimeout(applyLogo1, 300);
})();
