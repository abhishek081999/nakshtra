/* Small markdown renderer covering what the class notes use. No dependencies. */
(function(){
  const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  function inline(s){
    // Walk the asterisks and nest them, so "**a *b* c**d" works where strict parsers give up.
    s=esc(s).replace(/~~(.+?)~~/g,"<del>$1</del>");
    let out="",stack=[],i=0;
    const close=t=>{stack.pop();out+=`</${t}>`};
    while(i<s.length){
      if(s[i]==="\\"&&s[i+1]==="*"){out+="*";i+=2;continue}
      if(s[i]!=="*"){out+=s[i++];continue}
      let n=0;while(s[i+n]==="*")n++;
      const spaceBefore=i===0||/\s/.test(s[i-1]),spaceAfter=i+n>=s.length||/\s/.test(s[i+n]);
      if(spaceBefore&&spaceAfter&&!stack.length){out+="*".repeat(n);i+=n;continue}
      i+=n;
      while(n>0){
        const top=stack[stack.length-1];
        if(top==="strong"&&n>=2){close("strong");n-=2}
        else if(top==="em"&&n>=1&&!(n===2&&!stack.includes("strong"))){close("em");n-=1}
        else if(n>=2&&!stack.includes("strong")){stack.push("strong");out+="<strong>";n-=2}
        else if(top!=="em"){stack.push("em");out+="<em>";n-=1}
        else{out+="*";n--}
      }
    }
    while(stack.length)close(stack[stack.length-1]);
    return out;
  }
  const LI=/^(\s*)([-*]|\d+\.)\s+(.*)$/;
  const indent=s=>s.match(/^ */)[0].length;
  const cells=r=>r.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(c=>c.trim());

  function blocks(lines,ctx){
    let html="",i=0;
    while(i<lines.length){
      const l=lines[i];
      if(!l.trim()){i++;continue}
      let m;
      if(/^ *---+ *$/.test(l)){html+="<hr>";i++;continue}
      if(m=l.match(/^ *(#{1,6}) +(.*)$/)){
        const lvl=m[1].length,text=m[2].replace(/[*]/g,"");
        let id=text.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"s";
        if(ctx.ids[id])id+="-"+(++ctx.ids[id]);else ctx.ids[id]=1;
        ctx.toc.push({lvl,text,id});
        const h=Math.min(lvl+1,6);
        html+=`<h${h} id="${id}" class="l${lvl}">${inline(m[2])}</h${h}>`;i++;continue;
      }
      if(/^ *>/.test(l)){
        const q=[];while(i<lines.length&&/^ *>/.test(lines[i]))q.push(lines[i++].replace(/^ *> ?/,""));
        html+=`<blockquote>${blocks(q,ctx)}</blockquote>`;continue;
      }
      if(/^ *\|/.test(l)){
        const rows=[];
        while(i<lines.length&&/^ *\|/.test(lines[i])){
          let r=lines[i++];
          // A cell that runs over several lines: keep going until the row closes.
          while(!/\|\s*$/.test(r)&&i<lines.length)r+="\n"+lines[i++];
          rows.push(r);
        }
        const isSep=r=>/^[\s|:-]+$/.test(r)&&r.includes("-");
        const head=rows.length>1&&isSep(rows[1])?cells(rows[0]):null;
        const body=(head?rows.slice(2):rows).map(cells);
        const cell=c=>c.includes("\n")?blocks(c.split("\n"),ctx):inline(c);
        const n=head?head.length:body[0].length;
        html+=`<div class="table c${Math.min(n,10)}" tabindex="0"><table>`;
        if(head)html+=`<thead><tr>${head.map(c=>`<th scope="col">${inline(c)}</th>`).join("")}</tr></thead>`;
        html+=`<tbody>${body.map(r=>`<tr>${r.map((c,k)=>`<td data-label="${head&&head[k]?esc(head[k].replace(/\*/g,"")).replace(/"/g,"&quot;"):""}"><div>${cell(c)}</div></td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        continue;
      }
      if(m=l.match(LI)){
        const base=m[1].length,ordered=/\d/.test(m[2]),start=parseInt(m[2])||1;
        const items=[];
        while(i<lines.length){
          const t=lines[i].match(LI);
          if(t&&t[1].length<=base+1&&t[1].length>=base){
            if(/\d/.test(t[2])!==ordered)break;
            items.push([t[3]]);i++;
          }else if(!lines[i].trim()){
            let j=i;while(j<lines.length&&!lines[j].trim())j++;
            const nx=lines[j]&&lines[j].match(LI);
            if(j<lines.length&&(indent(lines[j])>base||(nx&&nx[1].length===base&&/\d/.test(nx[2])===ordered))){items[items.length-1].push("");i=j}
            else break;
          }else if(indent(lines[i])>base){items[items.length-1].push(lines[i]);i++}
          else break;
        }
        const tag=ordered?"ol":"ul";
        html+=`<${tag}${ordered&&start>1?` start="${start}"`:""}>`+items.map(it=>{
          const [first,...rest]=it,min=Math.min(...rest.filter(x=>x.trim()).map(indent));
          return `<li>${inline(first)}${rest.some(x=>x.trim())?blocks(rest.map(x=>x.slice(min)),ctx):""}</li>`;
        }).join("")+`</${tag}>`;
        continue;
      }
      const p=[l.trim()];i++;
      while(i<lines.length&&lines[i].trim()&&!/^ *(#{1,6} |>|\||---+ *$)/.test(lines[i])&&!LI.test(lines[i]))p.push(lines[i++].trim());
      html+=`<p>${p.map(inline).join("<br>")}</p>`;
    }
    return html;
  }
  globalThis.renderMarkdown=src=>{
    const ctx={toc:[],ids:{}};
    return {html:blocks(src.replace(/\r/g,"").replace(/\t/g,"    ").split("\n"),ctx),toc:ctx.toc};
  };
})();
