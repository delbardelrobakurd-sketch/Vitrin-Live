const fs = require("fs");
const ver = "20261220-crown-v2";

for (const sw of ["sw.js", "service-worker.js"]) {
  if (fs.existsSync(sw)) {
    const next = fs.readFileSync(sw, "utf8").replace(/vitrin-cache-[^\s"']+/g, `vitrin-cache-${ver}`);
    fs.writeFileSync(sw, next, "utf8");
  }
}

if (fs.existsSync("index.html")) {
  let html = fs.readFileSync("index.html", "utf8");
  html = html.replace(/vitrin-logo-1\.svg(\?v=[^"'\s)]*)?/g, `vitrin-logo-1.svg?v=${ver}`);
  fs.writeFileSync("index.html", html, "utf8");
}
console.log("patched:", ver);
