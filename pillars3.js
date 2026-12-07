/* أركان الإسلام / أركان الإيمان: build the house (kids-app-design, user 2026-12-07: "confusing to kids", "make me say wow").
   - each pillar starts pale and grey; once the child opens and hears it, it rises into full colour with a sparkle (a collection to complete);
   - the next pillar glows, so the child always knows where to tap;
   - the games get big labelled buttons at the bottom (they were small icons beside the falcon);
   - all pillars learned: the whole building shines gold and the falcon cheers.
   Uses the page's own openCard / done / talk / fanfare / rain; recordings and words are unchanged. */
(function(){
  const D=document,R=D.documentElement,ISL=/islam\.html/.test(location.pathname),N=ISL?5:6;
  const BOY=((window.NAJMA&&NAJMA.me)||{}).gender==="m",AD=x=>String(x).replace(/\d/g,c=>"٠١٢٣٤٥٦٧٨٩"[c]);
  const st=D.createElement("style");st.textContent=`
html.p3 #nfTools{display:none!important}
html.p3 main{padding-bottom:calc(min(9vw,13vh) + 4vh)!important}
html.p3 main .building .col .e img{transition:filter .6s,opacity .6s,transform .6s}
html.p3 main .building .col:not(.done) .e img{filter:grayscale(1) brightness(1.08) contrast(.85);opacity:.55}
html.p3 main .building .col:not(.done) .t{opacity:.75}
html.p3 main .building .col.p3next{z-index:2}
html.p3 main .building .col.p3next .e img{opacity:.9;filter:grayscale(.2);animation:p3glow 1.6s ease-in-out infinite}
html.p3 main .building .col.p3next::before{content:"";position:absolute;top:-2.6cqw;left:50%;transform:translateX(-50%);width:4.4cqw;height:4.4cqw;border-radius:50%;border:.4cqw solid #fff;z-index:3;
  background:#12a594 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M17 4L4 12l13 8z' fill='white'/%3E%3C/svg%3E") center/50% no-repeat;box-shadow:0 .5cqw 0 #0b6f64;animation:p3bob 1.2s ease-in-out infinite}
html.p3 main .building .col.p3rise .e img{animation:p3rise .9s cubic-bezier(.34,1.56,.64,1)}
html.p3 main .building.p3all{filter:drop-shadow(0 0 2.4cqw rgba(255,206,72,.95)) drop-shadow(0 12px 14px rgba(110,62,15,.25))!important;animation:p3shine 2.4s ease-in-out 2}
@keyframes p3glow{50%{transform:translateY(-.6cqw) scale(1.04);box-shadow:0 0 0 .6cqw #ffc83d,0 0 3cqw 1cqw rgba(255,200,61,.8)}}
@keyframes p3bob{50%{transform:translate(-50%,-.6cqw)}}
@keyframes p3rise{0%{transform:translateY(40%) scale(.6);opacity:.3}60%{transform:translateY(-8%) scale(1.12)}100%{transform:none}}
@keyframes p3shine{50%{transform:scale(1.015)}}
#p3bar{position:fixed;z-index:22;bottom:calc(2.5vh + env(safe-area-inset-bottom));left:calc(min(22vw,250px) + 1vw);right:2vw;display:flex;gap:1.4vw;align-items:center;justify-content:center;font-family:"Baloo Bhaijaan 2",system-ui,sans-serif}
#p3bar .pb{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.8vw;height:min(6.2vw,10vh);min-height:52px;padding:0 1.5vw;border-radius:999px;
  background:linear-gradient(#fffdf6,#fbe6c0);border:3px solid #fff;box-shadow:0 5px 0 #e0bf86,0 9px 16px rgba(110,70,15,.2);font:800 min(1.9vw,3vh)/1 "Baloo Bhaijaan 2",system-ui;color:#13275a;white-space:nowrap;transition:transform .12s}
#p3bar .pb:active{transform:translateY(3px) scale(.97);box-shadow:0 2px 0 #e0bf86}
#p3bar .pb img{width:min(4.2vw,6.4vh);height:min(4.2vw,6.4vh);object-fit:contain}
#p3bar .pb.pri{background:linear-gradient(#2cc2ae,#0b7f73);color:#fff;border-color:#bff2ea;box-shadow:0 5px 0 #075d58,0 9px 16px rgba(7,93,88,.25)}
#p3prog{display:flex;align-items:center;gap:.8vw;height:min(6.2vw,10vh);min-height:52px;padding:0 1.4vw;border-radius:999px;background:linear-gradient(#fffdf6,#fbe6c0);border:3px solid #fff;box-shadow:0 5px 0 #e0bf86;font:800 min(1.9vw,3vh)/1 "Baloo Bhaijaan 2",system-ui;color:#13275a;white-space:nowrap}
#p3prog .pl{display:flex;gap:.5vw}#p3prog .pl i{width:min(2.6vw,3.6vh);height:min(2.6vw,3.6vh);border-radius:50%;background:#eadcbf;box-shadow:inset 0 2px 3px rgba(0,0,0,.12)}
#p3prog .pl i.on{background:radial-gradient(circle at 35% 35%,#ffe27a,#f5b700);box-shadow:0 0 0 2px #fff}
@media (orientation:portrait){#p3bar{left:2vw;right:2vw;flex-wrap:wrap}}
html.p3 main .building{max-width:min(100%,1000px,calc((100vh - 200px) * ${ISL?2.34:1.95}))!important}
@media (max-height:540px){html.p3 main .building{max-width:min(100%,calc((100vh - 150px) * ${ISL?2.34:1.95}))!important;margin-top:0!important}}
@media (prefers-reduced-motion:reduce){html.p3 main .building .col.p3next .e img,html.p3 main .building .col.p3next::before,html.p3 main .building .col.p3rise .e img,html.p3 main .building.p3all{animation:none!important}}`;
  D.head.appendChild(st);
  function go(){if(D.getElementById("p3bar")||!D.querySelector("main .building .col"))return;R.classList.add("p3");
    const intro=D.getElementById("introBtn"),game=D.getElementById("game"),more=[...D.querySelectorAll("button")].find(b=>/ألعاب أكثر/.test(b.textContent));
    const bar=D.createElement("div");bar.id="p3bar";
    bar.innerHTML=`<button class="pb" id="p3hear"><img src="img/approved/v4/ic-listen.webp" alt="">${BOY?"اسمع":"اسمعي"}</button>`+
      (game?`<button class="pb" id="p3order"><img src="img/approved/v4/ic-cards.webp" alt="">${BOY?"رتّب الأركان":"رتّبي الأركان"}</button>`:"")+
      (more?`<button class="pb pri" id="p3more"><img src="img/approved/v4/ic-playall.webp" alt="">${BOY?"العب":"العبي"}</button>`:"")+
      `<div id="p3prog"><div class="pl">${"<i></i>".repeat(N)}</div><span></span></div>`;
    D.body.appendChild(bar);
    D.getElementById("p3hear").onclick=()=>intro&&intro.click();
    if(game)D.getElementById("p3order").onclick=()=>game.click();
    if(more)D.getElementById("p3more").onclick=()=>more.click();
    const cols=()=>[...D.querySelectorAll("main .building .col")],shown=new Set(cols().filter(c=>c.classList.contains("done")).map(c=>c.dataset.i));
    const bld=D.querySelector("main .building");
    /* the sign said the same as the title: it now says what the building means */
    const sg=D.querySelector("main .building .pv-title");if(sg){sg.style.fontSize="3.2cqw";sg.style.whiteSpace="nowrap"}if(sg)sg.textContent=ISL?"بُنِيَ الإسلامُ على خَمْس":"أركانُ الإيمانِ سِتّة";
    function render(){const C=cols(),n=C.filter(c=>c.classList.contains("done")).length;
      C.forEach(c=>c.classList.remove("p3next"));const nx=C.find(c=>!c.classList.contains("done"));if(nx)nx.classList.add("p3next");
      bar.querySelectorAll(".pl i").forEach((x,i)=>x.classList.toggle("on",i<n));bar.querySelector("#p3prog span").textContent=`${AD(n)} من ${AD(N)}`;
      bld.classList.toggle("p3all",n>=N);return n}
    /* when the pillar card closes, the pillar just learned rises into colour */
    function reveal(){const fresh=cols().filter(c=>c.classList.contains("done")&&!shown.has(c.dataset.i));const n=render();
      fresh.forEach((c,k)=>{shown.add(c.dataset.i);setTimeout(()=>{c.classList.remove("p3rise");void c.offsetWidth;c.classList.add("p3rise");try{window.burstAt&&burstAt(c);window.popSnd&&popSnd()}catch(e){}},250+k*300)});
      if(fresh.length&&n>=N){setTimeout(()=>{try{fanfare();rain()}catch(e){}try{talk(ISL?(BOY?"عفيه عليك! بنيت بيت الإسلام كامل!":"عفيه عليج! بنيتي بيت الإسلام كامل!"):(BOY?"عفيه عليك! تعلّمت أركان الإيمان الستة!":"عفيه عليج! تعلّمتي أركان الإيمان الستة!"))}catch(e){}},900)}}
    const cm=D.getElementById("cardModal");if(cm)new MutationObserver(()=>{if(!cm.classList.contains("show"))reveal()}).observe(cm,{attributes:true,attributeFilter:["class"]});
    /* stars reset by a grown-up: render again (only when the number learned changes, so this never loops) */
    let last=-1;setInterval(()=>{const n=cols().filter(c=>c.classList.contains("done")).length;if(n!==last){last=n;if(n<shown.size){shown.clear();cols().filter(c=>c.classList.contains("done")).forEach(c=>shown.add(c.dataset.i))}render()}},800);
    render()}
  /* after frame.js and pavilion.js have placed everything */
  addEventListener("load",()=>setTimeout(go,120));
})();
