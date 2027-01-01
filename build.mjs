// Builds the static site into public/. No packages needed: node build.mjs
import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const S=JSON.parse(read('site.json')),langs=['en','th','km'],label={en:'EN',th:'ไทย',km:'ខ្មែរ'};
const C=Object.fromEntries(langs.map(l=>[l,JSON.parse(read(`content/${l}.json`))]));
const VER=Date.now().toString(36);
const css=read('assets/style.css'),hero=read('assets/hero.svg.html');
const out=new URL(process.argv[2]?process.argv[2]+'/':'public/',import.meta.url);
const today=new Date().toISOString().slice(0,10);
// A country page is only built with publish:true, a licence number and an unexpired date.
const markets=Object.keys(S.markets).filter(k=>{const m=S.markets[k];if(!m.publish)return false;
 if(!m.licence||!(m.validUntil>=today)){console.warn(`SKIPPED ${k}: licence missing or expired`);return false}return true});
const date=(d,l)=>new Intl.DateTimeFormat({en:'en-GB',th:'th-TH-u-ca-gregory',km:'km-KH-u-nu-khmr'}[l],{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d));
const band=(c,h,id='')=>`<section class="${c} band"${id&&` id="${id}"`}><div class="in">${h}</div></section>`;
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
const tel=a=>a.map(p=>`<a href="tel:${p.replace(/ /g,'')}">${p}</a>`).join('');
const head=(h,p)=>band('head',`<h1>${h}</h1><p>${p}</p>`);
const more=(t,p)=>`<a class="more" href="${p}.html">${t.more}</a>`;
const lic=(t,l,k='malaysia')=>{const m=S.markets[k];return band('lic',`<dl><div><dt>${t.g1}</dt><dd>No. 072/17</dd></div>${markets.includes(k)?`<div><dt>${t.a4}: ${t.mk[k].n}</dt><dd>${m.licence}</dd></div><div><dt>${t.g3}</dt><dd>${date(m.validUntil,l)}</dd></div>`:''}<div><dt>${t.g5}</dt><dd>${t.g6}</dd></div></dl>`)};
const inds=t=>`<ul class="ind">${[1,2,3,4,5].map(i=>`<li><b>${t['i'+i]}</b>${t['i'+i+'b']?`<span>${t['i'+i+'b']}</span>`:''}</li>`).join('')}</ul>`;
const steps=t=>band('steps',`<h2>${t.s0}</h2><ol>${[1,2,3,4,5].map(i=>`<li><h3>${t['s'+i]}</h3><p>${t['s'+i+'b']}</p></li>`).join('')}</ol>`);
const list=(h,a)=>band('steps',`<h2>${h}</h2><ol>${a.map(x=>`<li><p>${x}</p></li>`).join('')}</ol>`);
const promise=(t,link='')=>band('work',`<div class="two"><div><h2>${t.w0}</h2><p>${t.w0b}</p>${link}</div><ul>${[1,2,3].map(i=>`<li><h3>${t['w'+i]}</h3><p>${t['w'+i+'b']}</p></li>`).join('')}</ul></div>`);
const ptel=t=>`<div class="tel"><h3>${t.d2}</h3>${tel(S.phonesPassport)}<p>Telegram: <a style="display:inline;font-size:inherit" href="https://t.me/${S.telegram}">@${S.telegram}</a></p></div>`;
const contact=(t,h='h2')=>band('contact',`<div class="two"><div><${h}>${t.k0}</${h}><p style="margin-top:14px">${t.k1}</p><p style="margin-top:22px"><b>${t.oh0}:</b> ${t.oh1}</p><p style="margin-top:12px">${S.address}</p><p><a style="display:inline;font-size:inherit" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(S.address)}" target="_blank" rel="noopener">${t.map}</a></p></div><div class="tel"><h3>${t.k2}</h3>${tel(S.phonesKh)}<h3 style="margin-top:18px">${t.k3}</h3>${tel(S.phonesTh)}<p>LINE: ${S.line}</p>${S.telegram?`<p>Telegram: <a style="display:inline;font-size:inherit" href="https://t.me/${S.telegram}" target="_blank" rel="noopener">@${S.telegram}</a></p>`:''}${S.myDesk?`<h3 style="margin-top:18px">${t.k4}</h3><p>${S.myDesk.name}, ${t.k4r}</p>${tel(S.myDesk.phones)}<p>WhatsApp: <a style="display:inline;font-size:inherit" href="https://wa.me/${S.myDesk.whatsapp.replace(/\D/g,'')}" target="_blank" rel="noopener">${S.myDesk.whatsapp}</a></p>`:''}${S.email?`<p>${t.em}: <a style="display:inline;font-size:inherit" href="mailto:${S.email}">${S.email}</a></p>`:''}</div></div>`);
const desk=t=>S.malaysiaDesk?`<div class="tel"><h3>${t.mkd}</h3><p>${S.malaysiaDesk.name}, ${S.malaysiaDesk.role}</p>${tel(S.malaysiaDesk.phones)}${S.email?`<p>${t.em}: <a style="display:inline;font-size:inherit" href="mailto:${S.email}">${S.email}</a></p>`:''}</div>`:'';
const glob=t=>band('glob',`<div class="two"><div><h2>${t.gl0}</h2><p style="margin-top:12px">${t.gl1}</p><a class="btn" style="margin-top:20px;display:inline-block" href="contact.html">${t.glc}</a></div><ol class="gsteps">${t.gls.map(s=>`<li>${s}</li>`).join('')}</ol></div>`);
const pic=(t,f,alt)=>`<section class="pic band"><div class="in"><figure style="margin:0"><img src="../assets/img/${f}.webp" alt="${alt}" loading="lazy" style="width:100%;max-height:420px;object-fit:cover;object-position:center 30%;border-radius:18px;display:block"><figcaption style="font-size:13px;opacity:.7;margin-top:6px">${t.ill}</figcaption></figure></div></section>`;
const svc=(t,hd=true)=>band('steps',`${hd?`<h2>${t.sv0}</h2><p>${t.sv1}</p>`:''}<ol>${t.sv.map(([h,p,u])=>`<li><h3>${h}</h3><p>${p}</p><a class="more" href="${u}.html">${t.more}</a></li>`).join('')}</ol>`);
const P={
 index:(t,l)=>[t.h1,`<section class="hero split"><div class="band"><div class="in hgrid"><div><h1>${t.h1}</h1><p>${t.lead}</p><div class="cta"><a class="btn" href="employers.html">${t.c1}</a><a class="btn alt" href="workers.html">${t.c2}</a></div></div><img class="hpic" src="../assets/img/hero-pic.webp" alt="P.M. Professional Manpower" width="780" height="756"></div></div></section>`+lic(t,l)+svc(t)+glob(t)+band('',`<div class="two"><div><h2>${t.e1}</h2><p>${t.e2}</p>${more(t,'employers')}</div>${inds(t)}</div>`)+steps(t)+promise(t,more(t,'workers'))+band('',`<div class="two"><div><h2>${t.d0}</h2><p>${t.d1}</p>${more(t,'passport')}</div>${ptel(t)}</div>`)+contact(t)],
 about:(t,l)=>[t.na,head(t.a0,t.a1)+pic(t,'about',t.na)+band('',`<h2>${t.vi0}</h2><p style="font-size:20px;max-width:60ch;margin-top:12px">${t.vi1}</p>`)+lic(t,l)+band('',`<div class="two"><h2>${t.a2}</h2><ul class="list">${li(t.a3)}</ul></div>`)+contact(t)],
 employers:t=>[t.n1,head(t.e1,t.e2)+pic(t,'employers',t.n1)+band('',`<div class="two"><div><h2>${t.q0}</h2><ul class="list">${li(t.q)}</ul></div>${inds(t)}</div>`)+steps(t)+glob(t)+contact(t)],
 workers:t=>[t.n2,head(t.w0,t.w0b)+pic(t,'workers',t.n2)+band('work',`<ul>${[1,2,3].map(i=>`<li><h3>${t['w'+i]}</h3><p>${t['w'+i+'b']}</p></li>`).join('')}</ul>`)+list(t.j0,t.j)+contact(t)],
 services:t=>[t.n5,head(t.sv0,t.sv1)+pic(t,'services',t.n5)+svc(t,false)+contact(t)],
 td:t=>[t.n6,head(t.t0,t.t1)+pic(t,'td',t.n6)+band('',`<div class="two"><div><h2>${t.t2}</h2><ul class="list">${li(t.t)}</ul></div><div><h2>${t.t3}</h2><ul class="list">${li(t.tdoc)}</ul></div></div>`)+band('',`<h2>${t.t4}</h2><p>${t.tafter}</p>`)+contact(t)],
 ethics:t=>[t.n7,head(t.x0,t.x1)+pic(t,'ethics',t.n7)+band('steps',`<ol>${t.x.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`)+band('',`<p><b>${t.x2}</b></p><a class="more" href="verify.html">${t.n8}</a>`)+contact(t)],
 verify:(t,l)=>[t.n8,head(t.v0,t.v1)+pic(t,'verify',t.n8)+band('',`<div class="two"><div><h2>${t.v2}</h2><dl><div><dt>${t.v4}</dt><dd>No. 072/17</dd></div>${markets.map(k=>`<div><dt>${t.a4}: ${t.mk[k].n}</dt><dd>${S.markets[k].licence} · ${t.g3} ${date(S.markets[k].validUntil,l)}</dd></div>`).join('')}<div><dt>${t.g5}</dt><dd>${t.g6}</dd></div></dl></div><div><h2>${t.v3}</h2><ul class="list">${li(t.v)}</ul></div></div>`)+contact(t)],
 faq:t=>[t.n9,head(t.q9,t.q9b)+pic(t,'faq',t.n9)+[['qe','fe'],['qw','fw']].map(([h,k])=>band('',`<h2>${t[h]}</h2>${t[k].map(([q,a])=>`<details style="margin-top:14px"><summary style="font-weight:600;cursor:pointer">${q}</summary><p style="margin-top:8px">${a}</p></details>`).join('')}`)).join('')+contact(t)],
 passport:t=>[t.n3,head(t.d0,t.d1)+pic(t,'passport',t.n3)+list(t.p0,t.p)+band('',ptel(t))],
 contact:t=>[t.n4,pic(t,'contact',t.n4)+contact(t,'h1')]
};
for(const k of markets)P[k]=(t,l)=>[t.mk[k].n,head(t.mk[k].t,t.ml)+lic(t,l,k)+pic(t,k,t.mk[k].n)+band('',`<div class="two"><h2>${t.e1}</h2>${inds(t)}</div>`)+steps(t)+(k=='malaysia'?band('',desk(t)):'')+contact(t)];
const page=(l,s)=>{const t=C[l],[title,body]=P[s](t,l),nav=[['about','na'],['services','n5'],['ethics','n7'],['employers','n1'],['workers','n2'],['passport','n3'],['contact','n4']];
return`<!doctype html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title} | P.M. Professional Manpower</title><meta name="description" content="${t.desc}"><meta property="og:type" content="website"><meta property="og:title" content="${title} | P.M. Professional Manpower"><meta property="og:description" content="${t.desc}"><meta property="og:image" content="${S.ogBase}/assets/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
${langs.map(x=>`<link rel="alternate" hreflang="${x}" href="${S.domain}/${x}/${s}.html">`).join('')}
<link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@400;600;700&family=Kantumruy+Pro:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/style.css?v=${VER}"></head><body>
<header><div class="in"><a class="logo" href="index.html"><img src="../assets/img/logo.webp" alt="" width="36" height="36" style="vertical-align:middle;margin-right:10px;background:#fff;border-radius:8px;padding:2px">P.M. Professional Manpower</a><nav aria-label="Main">${nav.map(([p,k])=>`<a href="${p}.html"${p==s?' aria-current="page"':''}>${t[k]}</a>`).join('')}</nav><div class="lang">${['km','th','en'].map(x=>`<a lang="${x}" href="../${x}/${s}.html"${x==l?' aria-current="true"':''}>${label[x]}</a>`).join('')}</div></div></header>
<main>${body}</main>
<footer class="band"><div class="in foot"><div><p>${S.company}</p><p lang="km">${S.companyKm}</p><p>${t.f1} 00022229</p><p><a href="verify.html">${t.n8}</a> · <a href="faq.html">${t.n9}</a></p></div><div><p>${t.mt}</p><ul>${markets.map(k=>`<li><a href="${k}.html">${t.mk[k].n}</a></li>`).join('')}</ul></div></div></footer>
<div class="fab" style="position:fixed;right:16px;bottom:16px;display:flex;flex-direction:column;gap:10px;z-index:99">${S.whatsapp?`<a href="https://wa.me/${S.whatsapp.replace(/\D/g,'')}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp" style="width:56px;height:56px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.25);color:#fff;font:700 13px/1 sans-serif;text-decoration:none">WA</a>`:''}${S.line?`<a href="https://line.me/R/ti/p/${encodeURIComponent(S.line)}" target="_blank" rel="noopener" aria-label="LINE" title="LINE ${S.line}" style="width:56px;height:56px;border-radius:50%;background:#06C755;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.25);color:#fff;font:700 14px/1 sans-serif;text-decoration:none">LINE</a>`:''}</div>
</body></html>`};
const put=(f,c)=>{const u=new URL(f,out);fs.mkdirSync(new URL('.',u),{recursive:true});fs.writeFileSync(u,c)};
fs.rmSync(out,{recursive:true,force:true});
for(const l of langs)for(const s in P)put(`${l}/${s}.html`,page(l,s));
put('assets/style.css',css);
if(fs.existsSync(new URL('assets/img',import.meta.url)))fs.cpSync(new URL('assets/img',import.meta.url),new URL('assets/img',out),{recursive:true});
const go=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>P.M. Professional Manpower</title>`;
const links=langs.map(l=>`<p><a href="/${l}/index.html">${label[l]}</a></p>`).join('');
put('index.html',go+`<script>{const n=(navigator.language||'en').slice(0,2);location.replace((['th','km'].includes(n)?n:'en')+'/index.html')}</script>${links}</html>`);
put('404.html',go+`<h1>${C.en.nf}</h1>${links}</html>`);
put('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${langs.flatMap(l=>Object.keys(P).map(s=>`<url><loc>${S.domain}/${l}/${s}.html</loc></url>`)).join('')}</urlset>`);
put('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${S.domain}/sitemap.xml\n`);
console.log(`${Object.keys(P).length} pages x ${langs.length} languages; countries: ${markets}`);
