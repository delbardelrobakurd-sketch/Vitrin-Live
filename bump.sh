#!/data/data/com.termux/files/usr/bin/bash
set -e
V=$(date +%Y%m%d%H%M%S)
for f in sw.js service-worker.js; do
  [ -f "$f" ] || continue
  node -e '
    const fs=require("fs"), p=process.argv[1], v=process.argv[2];
    let s=fs.readFileSync(p,"utf8");
    s=s.replace(/(CACHE[A-Z0-9_]*\s*=\s*["'\''])([^"'\'']+)/g, `$1vitrin-${v}`);
    if(!/skipWaiting/.test(s)) s=`self.addEventListener("install",()=>self.skipWaiting());\n`+s;
    if(!/caches\.keys/.test(s)){
      s+=`\nself.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>!k.includes("${v}")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});\n`;
    }
    fs.writeFileSync(p,s,"utf8");
  ' "$f" "$V"
done
if [ -f index.html ]; then
  node -e '
    const fs=require("fs"), v=process.argv[1];
    let s=fs.readFileSync("index.html","utf8");
    s=s.replace(/(manifest\.json)(\?v=[^"'\''\s>]+)?/g, `$1?v=${v}`);
    fs.writeFileSync("index.html",s,"utf8");
  ' "$V"
fi
git add -A && git commit -m "bump cache $V" && git push origin main
echo "DONE: $V"
