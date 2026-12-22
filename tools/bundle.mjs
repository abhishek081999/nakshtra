// Rebuilds js/notes-offline.js, which is only used when index.html is opened by double-click.
// Run: node tools/bundle.mjs
import fs from "node:fs";
const out={};
for(const f of fs.readdirSync("notes"))if(f.endsWith(".md"))out[f.slice(0,-3)]=fs.readFileSync("notes/"+f,"utf8");
fs.writeFileSync("js/notes-offline.js","globalThis.OFFLINE_NOTES="+JSON.stringify(out)+";\n");
console.log(Object.keys(out).length,"notes bundled");
