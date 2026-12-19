const fs = require("fs");

for (const sw of ["sw.js", "service-worker.js"]) {
  if (fs.existsSync(sw)) {
    const next = fs.readFileSync(sw, "utf8").replace(/vitrin-cache-[^\s"']+/g, "vitrin-cache-20261220-fix5");
    fs.writeFileSync(sw, next, "utf8");
  }
}

if (fs.existsSync("index.html")) {
  const nextHtml = fs.readFileSync("index.html", "utf8").replace(/v=20261220-fix4/g, "v=20261220-fix5");
  fs.writeFileSync("index.html", nextHtml, "utf8");
}
console.log("patched fix5");
