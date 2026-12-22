// Proves every word of every note survives rendering. Run: node tools/check.mjs
import fs from "node:fs";
import "../js/data.js";import "../js/markdown.js";
const norm=s=>s.replace(/[^\p{L}\p{N}\p{M}⚑₹]+/gu," ").trim();
let bad=0;
for(const n of LIB){
  const src=fs.readFileSync(`notes/${n.slug}.md`,"utf8"),{html,toc}=renderMarkdown(src);
  // ordered-list numbers become <ol> markers, so drop them from the source side
  const want=norm(src.replace(/^[\s>]*\d+\.\s/gm," ").replace(/[*]/g,"").replace(/~~/g,"")).split(" ");
  const text=html.replace(/<\/?(strong|em|del)>/g,"").replace(/<[^>]*>/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
  const got=norm(text.replace(/[*]/g,"")).split(" ");
  let k=0;while(k<want.length&&want[k]===got[k])k++;
  const same=k===want.length&&got.length===want.length;
  const stray=(text.match(/\*/g)||[]).length,pipes=(text.match(/\|/g)||[]).length;
  if(!same||stray||pipes)bad++;
  console.log(same?"ok  ":"DIFF",n.slug.padEnd(18),want.length+" words",toc.length+" headings",stray||pipes?`stray * ${stray} | ${pipes}`:"",same?"":`at "${want.slice(k-3,k+6).join(" ")}" vs "${got.slice(k-3,k+6).join(" ")}"`);
  if(stray)console.log("   ",[...text.matchAll(/.{30}\*+.{30}/g)].slice(0,4).map(m=>m[0]).join(" ## "));
}
process.exit(bad?1:0);
