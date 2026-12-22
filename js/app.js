(function(){
const $=(s,r=document)=>r.querySelector(s),main=$("#main"),root=document.documentElement;
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const icon=(n,extra="")=>`<svg class="icon" viewBox="0 0 64 64" aria-hidden="true" ${extra}>${ICONS[n.i]}</svg>`;
const fmt=m=>`${Math.floor(m/60)}°${String(m%60).padStart(2,"0")}'`;
// All positions in arc-minutes: a nakshatra is 800', a pada 200', a sign 1800'.
const span=n=>{const a=n.i*800,b=a+800,s=Math.floor(a/1800),e=Math.floor((b-1)/1800);
  return s===e?`${fmt(a%1800)} to ${fmt(b-s*1800)} ${SIGNS[s][0]}`:`${fmt(a%1800)} ${SIGNS[s][0]} to ${fmt(b-e*1800)} ${SIGNS[e][0]}`};
const navamsha=n=>[0,1,2,3].map(p=>SIGNS[(n.i*4+p)%12][0]).join(", ");

/* Notes: read live from notes/*.md; opened as a local file, use the bundled copy. */
const cache={};let offline;
function loadOffline(){
  return offline||=new Promise((ok,no)=>{const s=document.createElement("script");s.src="js/notes-offline.js";s.onload=()=>ok(OFFLINE_NOTES);s.onerror=no;document.head.append(s)});
}
function getNote(slug){
  return cache[slug]||=(location.protocol==="file:"?loadOffline().then(o=>o[slug]):fetch(`notes/${slug}.md`).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}))
    .then(src=>renderMarkdown(src)).catch(e=>{delete cache[slug];throw e});
}

/* Wheel */
function wheel(){
  const C=400,pt=(r,min)=>{const a=(min/21600*360-90)*Math.PI/180;return [(C+r*Math.cos(a)).toFixed(2),(C+r*Math.sin(a)).toFixed(2)]};
  const ring=(r1,r2,a,b)=>`M${pt(r2,a)}A${r2} ${r2} 0 0 1 ${pt(r2,b)}L${pt(r1,b)}A${r1} ${r1} 0 0 0 ${pt(r1,a)}Z`;
  const arc=(r,a,b,flip)=>flip?`M${pt(r,b)}A${r} ${r} 0 0 0 ${pt(r,a)}`:`M${pt(r,a)}A${r} ${r} 0 0 1 ${pt(r,b)}`;
  const low=m=>m>5400&&m<16200;
  let defs="",segs="",signs="",padas="";
  SIGNS.forEach(([en,hi],i)=>{const a=i*1800,b=a+1800,f=low(a+900);
    defs+=`<path id="r${i}" d="${arc(f?217:206,a,b,f)}"/>`;
    signs+=`<path class="rashi" d="${ring(188,235,a,b)}"/><text class="rn"><textPath href="#r${i}" startOffset="50%">${en}</textPath></text>`});
  for(let p=0;p<108;p++)padas+=`<path class="pada" d="M${pt(239,p*200)}L${pt(p%4?245:251,p*200)}"/>`;
  NAK.forEach(n=>{const a=n.i*800,mid=a+400,f=low(mid),[x,y]=pt(299,mid),w=n.name.split(" ");
    const rs=w.length>1?(f?[368,383]:[379,364]):[f?372:363];
    const nm=w.map((t,k)=>{const id=`n${n.i}-${k}`;defs+=`<path id="${id}" d="${arc(rs[k],a-120,a+920,f)}"/>`;return `<text class="nm"><textPath href="#${id}" startOffset="50%">${t}</textPath></text>`}).join("");
    segs+=`<a href="#/${n.slug}" class="${n.lord}" data-i="${n.i}" aria-label="${n.name}, ${n.lord}"><path class="seg" d="${ring(253,350,a,a+800)}"/><svg class="icon glyph" x="${x-24}" y="${y-24}" width="48" height="48" viewBox="0 0 64 64">${ICONS[n.i]}</svg>${nm}</a>`});
  const A=ABHIJIT;segs+=`<a href="#/abhijit" class="${A.tone}" data-i="27" aria-label="Abhijit, within Capricorn"><path fill="transparent" d="${ring(236,254,A.from-60,A.to+60)}"/><path class="seg" d="${ring(236,254,A.from,A.to)}"/></a>`;
  return `<svg class="wheel" viewBox="4 4 792 792" role="group" aria-label="Wheel of the 27 nakshatras around the 12 signs, with Abhijit"><defs>${defs}</defs><g class="turn">${signs}${padas}${segs}</g><g class="hub"></g></svg>`;
}
const byI=i=>NAK[i]||ABHIJIT;
function hub(n){
  $(".hub").innerHTML=`<a href="#/${n.slug}" class="${n.tone}" tabindex="-1" aria-hidden="true"><circle cx="400" cy="400" r="180" fill="transparent"/><svg class="icon" x="355" y="246" width="90" height="90" viewBox="0 0 64 64">${ICONS[n.i]}</svg>
  <text class="hi" x="400" y="394" lang="hi">${n.hi}</text><text class="en" x="400" y="430">${n.name}</text><text class="meta" x="400" y="463">${esc(n.deity)}</text><text class="meta" x="400" y="490">${n.lord?`Lord: ${n.lord}`:"Within Capricorn"}</text></a>`;
  document.querySelectorAll(".wheel a[data-i]").forEach(a=>a.classList.toggle("on",+a.dataset.i===n.i));
}

function home(){
  document.title="Nakshatra class notes";root.removeAttribute("class");
  let last;try{last=LIB.find(n=>n.slug===localStorage.last)}catch(e){}
  const start=last||NAK[0];
  main.innerHTML=`<section class="sky"><div class="sky-in"><div class="sky-text">
    <h1>Class notes on all 27 nakshatras and Abhijit</h1>
    <p>Stories, deities, psychology, padas, planets, activation ages and remedies, exactly as taught in class. Pick one from the wheel.</p>
    <a class="go" href="#/${start.slug}">${last?`Continue with ${last.name}`:"Start with Ashwini"}</a></div>${wheel()}</div></section>
  <section class="wrap"><h2>Three rounds of nine lords</h2><p>The same nine lords repeat three times around the sky. Nakshatras that share a lord share a colour.</p>
    <div class="lords">${LORDS.map(l=>`<div class="lh ${l}">${l}</div>`).join("")}${NAK.map(n=>`<a class="tile ${n.lord}" style="--o:${(n.i%9)*3+Math.floor(n.i/9)}" href="#/${n.slug}">${icon(n)}<span class="hi" lang="hi">${n.hi}</span><b>${n.name}</b><small>${esc(n.deity)}</small></a>`).join("")}</div>
    <a class="extra Abhijit" href="#/abhijit">${icon(ABHIJIT)}<span><span class="hi" lang="hi">${ABHIJIT.hi}</span><b>Abhijit</b> The short stretch between Uttara Ashadha and Shravana, outside the nine-lord cycle. Deity Vishnu.</span></a></section>
  <section class="wrap guides"><h2>Across every nakshatra</h2><p>These notes apply to the whole sky. Each nakshatra page also names its balancing planet, tree and fragrance.</p>
    <div class="pair">${GUIDES.map(g=>`<a class="${g.tone}" href="#/${g.slug}">${icon(g)}<span><span class="hi" lang="hi">${g.hi}</span><b>${g.name}</b>${g.text}</span></a>`).join("")}</div></section>
  <section class="finder"><div class="wrap"><h2>Find a nakshatra by degree</h2><p>Enter a planet's or lagna's sidereal position to get its nakshatra, pada and navamsha.</p>
    <form><label>Sign<select name="s">${SIGNS.map(([e,h],i)=>`<option value="${i}">${e} ${h}</option>`).join("")}</select></label>
    <label>Degrees<input name="d" type="number" inputmode="numeric" min="0" max="29" value="10"></label>
    <label>Minutes<input name="m" type="number" inputmode="numeric" min="0" max="59" value="0"></label></form><div class="out" aria-live="polite"></div></div></section>`;
  hub(start.guide?NAK[0]:start);
  const w=$(".wheel");let touch=false;
  const at=e=>e.target.closest("a[data-i]");
  w.addEventListener("pointerdown",e=>{touch=e.pointerType!=="mouse"});
  w.addEventListener("pointerover",e=>{const a=at(e);if(a&&e.pointerType==="mouse")hub(byI(a.dataset.i))});
  w.addEventListener("focusin",e=>{const a=at(e);if(a&&!touch)hub(byI(a.dataset.i))});
  // On touch the first tap shows the name in the centre, the second opens it.
  w.addEventListener("click",e=>{const a=at(e);if(a&&touch&&!a.classList.contains("on")){e.preventDefault();hub(byI(a.dataset.i))}touch=false});
  const f=$(".finder form"),find=()=>{
    const ok=f.checkValidity()&&f.d.value!==""&&f.m.value!=="";
    if(!ok){$(".out").textContent="Use 0 to 29 degrees and 0 to 59 minutes.";return}
    const min=+f.s.value*1800+ +f.d.value*60+ +f.m.value,n=NAK[Math.floor(min/800)],p=Math.floor(min/200);
    $(".out").innerHTML=`<a class="found ${n.lord}" href="#/${n.slug}">${icon(n)}<span><b>${n.name}, pada ${p%4+1}</b>${SIGNS[p%12][0]} navamsha. Lord ${n.lord}, deity ${esc(n.deity)}.</span></a>${min>=ABHIJIT.from&&min<ABHIJIT.to?`<a class="found Abhijit" href="#/abhijit">${icon(ABHIJIT)}<span><b>Also in Abhijit</b>This degree falls within its span, 6°40'00" to 10°53'20" Capricorn.</span></a>`:""}`};
  f.addEventListener("input",find);f.addEventListener("submit",e=>e.preventDefault());find();
}

/* Note */
let spy;
async function note(n,section){
  if(main.dataset.slug!==n.slug){
    main.innerHTML=`<p class="msg">Opening ${n.name}…</p>`;
    let r;try{r=await getNote(n.slug)}catch(e){
      if(route().n===n)main.innerHTML=`<p class="msg">The ${n.name} notes didn't load. Check your connection, then <a href="" onclick="location.reload();return false">reload the page</a>.</p>`;return}
    if(route().n!==n)return;
    document.title=n.guide?`${n.name} notes`:`${n.name} nakshatra notes`;root.className=n.tone;
    try{localStorage.last=n.slug}catch(e){}
    const first=r.toc[0],body=r.html.replace(/^<h2[^>]*>.*?<\/h2>/,"");
    const N=LIB.length,k=LIB.indexOf(n),prev=LIB[(k+N-1)%N],next=LIB[(k+1)%N];
    const toc=r.toc.slice(1).filter(t=>t.lvl<3);
    main.innerHTML=`<header class="cover"><div class="cover-in"><div><span class="hi" lang="hi">${n.hi}</span><h1>${n.name}</h1><p class="title" id="${first.id}">${esc(first.text)}</p>
      <dl class="facts">${(n.facts||[["Position",span(n)],["Lord",n.lord],["Deity",n.deity],["Symbol",n.symbol],["Navamshas",navamsha(n)]]).map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}${n.balance?`<div><dt>Balanced by</dt><dd><a href="#/balancing-planets">${n.balance}</a></dd></div>`:""}${n.tree?`<div><dt>Tree</dt><dd><a href="#/nakshatra-trees">${n.tree}</a></dd></div>`:""}${n.scent?`<div><dt>Fragrance</dt><dd><a href="#/fragrances">${n.scent}</a></dd></div>`:""}</dl></div>${icon(n)}
      <ol class="steps" aria-label="Core energy">${n.core.map(c=>`<li>${c}</li>`).join("")}</ol></div></header>
    <div class="read"><details class="toc"><summary>Contents</summary><nav aria-label="Contents">${toc.map(t=>`<a class="${t.lvl===1?"part":""}" href="#/${n.slug}/${t.id}">${esc(t.text)}</a>`).join("")}</nav></details>
      <article class="note">${body}</article>
      <nav class="turnpage" aria-label="Neighbouring notes"><a class="${prev.tone}" href="#/${prev.slug}">${icon(prev)}<span>Previous<b>${prev.name}</b></span></a><a class="${next.tone}" href="#/${next.slug}">${icon(next)}<span>Next<b>${next.name}</b></span></a></nav></div>`;
    main.dataset.slug=n.slug;
    const d=$(".toc"),wide=matchMedia("(min-width:62.01rem)");d.open=wide.matches;
    d.addEventListener("click",e=>{if(e.target.closest("a")&&!wide.matches)d.open=false});
    const links=new Map([...d.querySelectorAll("a")].map(a=>[a.hash.split("/")[2],a]));
    const heads=[...document.querySelectorAll(".note h2,.note h3")].filter(h=>links.has(h.id));
    let cur;spy=()=>{let h=null;for(const x of heads){if(x.getBoundingClientRect().top>110)break;h=x}
      const a=h&&links.get(h.id);if(a===cur)return;cur?.classList.remove("on");cur=a;
      if(a){a.classList.add("on");if(wide.matches){const y=a.offsetTop-d.clientHeight/2;d.scrollTop=y}}};
    if(!section)scrollTo(0,0);
  }else if(!section)scrollTo(0,0);
  if(section){
    if(pendingMark){highlight(pendingMark,section);pendingMark=""}
    const el=$("mark.hit")||document.getElementById(section);
    if(el)el.scrollIntoView({block:el.matches("mark")?"center":"start"});
  }
  onScroll();
}

/* Mark the searched words inside the section that was opened. */
let pendingMark="";
function highlight(q,section){
  document.querySelectorAll(".note mark").forEach(m=>m.replaceWith(...m.childNodes));
  const art=$(".note"),from=document.getElementById(section);if(!art||!from)return;
  const walk=document.createTreeWalker(art,NodeFilter.SHOW_TEXT),hits=[];let t;
  while(t=walk.nextNode()){
    if(!(from.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING||from.contains(t)))continue;
    const h=t.parentElement.closest("h2,h3,h4,h5,h6");if(h&&h!==from&&hits.length)break;
    const k=t.data.toLowerCase().indexOf(q);if(k>-1)hits.push([t,k]);
    if(hits.length>40)break;
  }
  hits.forEach(([t,k],i)=>{const r=document.createRange();r.setStart(t,k);r.setEnd(t,k+q.length);const m=document.createElement("mark");if(!i)m.className="hit";r.surroundContents(m)});
}

/* Search */
const dlg=$("#search"),q=$("#q"),results=$("#results");let index;
const buildIndex=()=>index||=Promise.all(LIB.map(async n=>{
  const r=await getNote(n.slug),box=new DOMParser().parseFromString(r.html,"text/html").body,rows=[];let id=r.toc[0].id,head=r.toc[0].text;
  const walk=el=>{for(const c of el.children){
    if(/^H[2-6]$/.test(c.tagName)){id=c.id;head=c.textContent;rows.push({id,head,text:head})}
    else if(c.matches("ul,ol,blockquote,.table,table,tbody,thead,td>div")&&!c.matches("thead"))walk(c);
    else if(c.tagName==="LI"){const own=c.cloneNode(true);own.querySelectorAll("ul,ol").forEach(x=>x.remove());rows.push({id,head,text:own.textContent});c.querySelectorAll(":scope>ul,:scope>ol").forEach(walk)}
    else if(c.tagName==="TR")rows.push({id,head,text:[...c.children].map(x=>x.textContent).join(": ")});
    else if(c.textContent.trim())rows.push({id,head,text:c.textContent})}};
  walk(box);rows.forEach(x=>x.low=x.text.toLowerCase());return {n,rows};
})).catch(e=>{index=null;throw e});
async function run(){
  const s=q.value.trim().toLowerCase();
  if(s.length<2){results.innerHTML="<p>Type two or more letters to search every note.</p>";return}
  let all;try{all=await buildIndex()}catch(e){results.innerHTML="<p>Some notes didn't load, so search isn't ready. Check your connection and type again.</p>";return}
  if(q.value.trim().toLowerCase()!==s)return;
  const mark=t=>{const k=t.toLowerCase().indexOf(s),a=Math.max(0,k-70),b=k+s.length+110;return (a?"…":"")+esc(t.slice(a,k))+`<mark>${esc(t.slice(k,k+s.length))}</mark>`+esc(t.slice(k+s.length,b))+(b<t.length?"…":"")};
  const groups=all.map(({n,rows})=>({n,hits:rows.filter(r=>r.low.includes(s))})).filter(g=>g.hits.length)
    .sort((a,b)=>b.n.name.toLowerCase().startsWith(s)-a.n.name.toLowerCase().startsWith(s)||LIB.indexOf(a.n)-LIB.indexOf(b.n));
  const total=groups.reduce((a,g)=>a+g.hits.length,0);
  results.innerHTML=total?`<p>${total} ${total===1?"match":"matches"} in ${groups.length} ${groups.length===1?"note":"notes"}</p>`+groups.map(({n,hits})=>`<section class="${n.tone}"><h2>${icon(n)}${n.name}</h2>${hits.slice(0,6).map(h=>`<a href="#/${n.slug}/${h.id}" data-q><b>${esc(h.head)}</b>${mark(h.text)}</a>`).join("")}${hits.length>6?`<p>${hits.length-6} more in ${n.name}. Add another word to narrow it down.</p>`:""}</section>`).join("")
    :`<p>Nothing matches “${esc(q.value.trim())}”. Try a shorter word or another spelling, such as “Shiva” for “Siva”.</p>`;
}
let timer;q.addEventListener("input",()=>{clearTimeout(timer);timer=setTimeout(run,140)});
const openSearch=()=>{if(!dlg.open)dlg.showModal();q.select();run();buildIndex().catch(()=>{})};
$("#open-search").onclick=openSearch;
addEventListener("keydown",e=>{if(e.key==="/"&&!dlg.open&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();openSearch()}});
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
results.addEventListener("click",e=>{const a=e.target.closest("a[data-q]");if(!a)return;e.preventDefault();pendingMark=q.value.trim().toLowerCase();dlg.close();if(location.hash===a.hash)go();else location.hash=a.hash});

$("#theme").onclick=()=>{const t=root.dataset.theme==="night"?"day":"night";root.dataset.theme=t;try{localStorage.theme=t}catch(e){}};

const bar=$(".progress");let raf;
function onScroll(){raf=0;const max=root.scrollHeight-innerHeight;bar.style.transform=`scaleX(${main.dataset.slug&&max>0?Math.min(1,scrollY/max):0})`;spy&&spy()}
addEventListener("scroll",()=>raf||=requestAnimationFrame(onScroll),{passive:true});

function route(){const [,slug,section]=location.hash.split("/");return {n:LIB.find(n=>n.slug===slug),section}}
function go(){const {n,section}=route();if(n)return note(n,section);delete main.dataset.slug;spy=null;home();scrollTo(0,0);onScroll()}
addEventListener("hashchange",()=>{if(location.hash==="#main"){main.focus();return}go()});
$(".skip").onclick=e=>{e.preventDefault();main.focus()};
go();
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js");
})();
