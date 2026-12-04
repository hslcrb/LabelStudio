export function generate(md) {
  const langs=["ko","en","ja"];
  const lines=md.replace(/\r\n/g,"\n").trim().split("\n");
  if(lines.shift()!=="# LabelStudio — Integrated development history") throw Error("Invalid title");
  const rows=[]; let row=null, lang=null;
  for(const raw of lines) {
    const line=raw.trim(); if(!line) continue;
    const h=/^## (E[0-9]{3}) \| (https:\/\/github\.com\/hslcrb\/LabelStudio\/(?:commit\/[a-f0-9]{40}|blob\/[a-f0-9]{40}\/[A-Za-z0-9_./-]+))$/.exec(line);
    if(h){if(rows.some(r=>r.id===h[1])||h[2].split("/").some(p=>p===".."||p===".")) throw Error("Invalid or duplicate evidence");row={id:h[1],url:h[2],ko:[],en:[],ja:[]};rows.push(row);lang=null;continue;}
    const l=/^### (ko|en|ja)$/.exec(line);
    if(l){if(!row||langs.find(k=>row[k].length===0)!==l[1])throw Error("Missing, duplicate or out-of-order language");lang=l[1];continue;}
    if(!row||!lang||/[<>[\]`]/.test(line)||/^[#>*_-]/.test(line))throw Error("Unsupported Markdown syntax");
    row[lang].push(line);
  }
  if(!rows.length||rows.some(r=>langs.some(l=>r[l].length<2)))throw Error("Missing language heading/body");
  return "// Generated from docs/integrated-history.md. Do not edit.\nexport type Language = \"ko\" | \"en\" | \"ja\";\nconst entries = "+JSON.stringify(rows,null,2)+" as const;\nexport function HistoryContent({ lang }: { lang: Language }) {\n  return <>{entries.map(entry => <section key={entry.id} aria-labelledby={entry.id} lang={lang}><h2 id={entry.id}>{entry[lang][0]}</h2>{entry[lang].slice(1).map((paragraph, index) => <p key={index}>{paragraph}</p>)}<a href={entry.url} target=\"_blank\" rel=\"noreferrer noopener\">{entry.id} · GitHub</a></section>)}</>;\n}\n";
}
