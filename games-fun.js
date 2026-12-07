/* عالمي games: more fun, clearer, more alive (user 2026-12-07: "make them fun and interactive and nicer"; kids-app-design).
   One add-on for play.html, so the games' own code stays as it is:
   - each game plays in its own approved scene (farm, meadow, sea, majlis, harbour) instead of the plain desert;
   - the pictures to drag sit on a wooden tray and bob gently, so a child sees what to pick up; everything is bigger;
   - the places to drop them stand on soft glowing plates;
   - a right answer bursts into sparkles and a star flies up to the star counter;
   - if the child waits, a hand shows how to drag (once per round, after 9 seconds; never during a drag);
   - the question is bigger and easier to read. */
(function(){
  if(typeof dragRound!=="function"||typeof play!=="function")return;
  const D=document;
  /* scenes (approved art already in the app) */
  const SC={homes:"../x/scmeadow",babies:"../x/scfarm",halves:"../x/scmeadow",shadows:"scene-name-majlis",lsa:"../x/scmeadow",vehicles:"scene-uae-harbour",
    hotcold:"scene-name-majlis",fruitveg:"../x/scfarm",routine:"scene-name-majlis",jigsaw:"../x/scmeadow",sizes:"../x/scmeadow",balance:"../x/scmeadow"};
  const st=D.createElement("style");st.textContent=`
#ttl{flex:0 1 auto!important;margin:0 auto;background:rgba(255,250,240,.9);padding:2px 22px;border-radius:999px;box-shadow:0 3px 8px rgba(80,50,10,.15)}
.q{font-size:34px!important;padding:6px 30px!important;background:rgba(255,250,240,.94)!important;border:3px solid #fff;box-shadow:0 5px 0 rgba(168,105,44,.4),0 10px 18px rgba(80,50,10,.18)!important}
.gf .its{position:relative;padding:10px 18px 14px!important;margin:0 auto 4px;border-radius:30px;align-self:center;min-width:60%;
  background:linear-gradient(#f3d6a4,#dcae6c);border:4px solid #fff2d8;box-shadow:0 8px 0 #a8743a,0 16px 24px rgba(80,45,10,.3),inset 0 3px 0 rgba(255,255,255,.5)}
.gf .its .it{animation:gfbob 2.6s ease-in-out infinite}
.gf .its .it:nth-child(2n){animation-delay:-.9s}.gf .its .it:nth-child(3n){animation-delay:-1.7s}
.gf .its .it.drag,.gf .its .it.back{animation:none}
@keyframes gfbob{50%{transform:translateY(-7px) rotate(-2deg)}}
.gf .tg:not(.bin)::before{content:"";position:absolute;left:8%;right:8%;bottom:-14px;height:26px;border-radius:50%;background:radial-gradient(rgba(255,255,255,.85),rgba(255,255,255,0) 70%);z-index:-1}
.gf .tg.gfpop{animation:gfpop .55s cubic-bezier(.34,1.56,.64,1)}
@keyframes gfpop{40%{transform:scale(1.16)}100%{transform:none}}
.gfsp{position:fixed;z-index:80;pointer-events:none;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;animation:gfsp .8s ease-out forwards}
@keyframes gfsp{to{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}
.gfstar{position:fixed;z-index:81;pointer-events:none;width:46px;height:46px;margin:-23px 0 0 -23px;transition:left .75s cubic-bezier(.5,-.3,.6,1),top .75s cubic-bezier(.5,-.3,.6,1),transform .75s,opacity .2s .7s}
.gfhand{position:fixed;z-index:79;pointer-events:none;font-size:56px;line-height:1;filter:drop-shadow(0 4px 4px rgba(0,0,0,.3));transition:left 1.3s ease-in-out,top 1.3s ease-in-out,opacity .3s}
.gfghost{position:fixed;z-index:78;pointer-events:none;opacity:.75;transition:left 1.3s ease-in-out,top 1.3s ease-in-out,opacity .3s}
@media (prefers-reduced-motion:reduce){.gf .its .it,.gf .tg.gfpop{animation:none!important}.gfhand,.gfghost,.gfstar{transition:none}}`;
  D.head.appendChild(st);
  /* scene per game */
  const _play=play;play=function(act){_play(act);try{const s=act&&SC[act.id];if(s)scene(s)}catch(e){}};
  /* bigger pictures, the tray, the hand hint */
  let hintT=null,hintEls=[];
  const clearHint=()=>{clearTimeout(hintT);hintEls.forEach(e=>e.remove());hintEls=[]};
  const _drag=dragRound;dragRound=function(cfg){
    const k=1.22,c=Object.assign({},cfg);
    if(!c.itemW||c.itemW<=130)c.itemW=Math.round((c.itemW||120)*k);if(!c.itemH||c.itemH<=130)c.itemH=Math.round((c.itemH||120)*k);
    c.items=(c.items||[]).map(it=>it.w||it.h||it.cls==="raw"?it:Object.assign({},it));
    c.targets=(c.targets||[]).map(t=>(t.cls||"").includes("bin")?t:Object.assign({},t,{w:t.w?Math.round(t.w*1.08):t.w,h:t.h?Math.round(t.h*1.08):t.h}));
    const r=_drag(c);const v=stage.querySelector(".view");if(v)v.classList.add("gf");
    clearHint();armHint();return r};
  function armHint(){clearTimeout(hintT);hintT=setTimeout(showHint,9000)}
  function showHint(){if(typeof dragging!=="undefined"&&dragging){armHint();return}
    const v=stage.querySelector(".view.gf");if(!v)return;const its=[...v.querySelectorAll(".its .it")];if(!its.length)return;
    const it=its[0],ks=it.dataset.k,tg=[...v.querySelectorAll(".tg")].find(t=>(t.dataset.k||"").split(",").includes(ks));if(!tg)return;
    const a=it.getBoundingClientRect(),b=tg.getBoundingClientRect();
    const gh=it.cloneNode(true);gh.className="gfghost";gh.style.cssText+=`;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    const h=D.createElement("div");h.className="gfhand";h.textContent="👆";h.style.left=(a.left+a.width/2-20)+"px";h.style.top=(a.top+a.height/2)+"px";
    D.body.append(gh,h);hintEls=[gh,h];
    setTimeout(()=>{gh.style.left=(b.left+b.width/2-a.width/2)+"px";gh.style.top=(b.top+b.height/2-a.height/2)+"px";h.style.left=(b.left+b.width/2-20)+"px";h.style.top=(b.top+b.height/2)+"px"},350);
    setTimeout(()=>{gh.style.opacity=0;h.style.opacity=0},1900);setTimeout(clearHint,2300)}
  D.addEventListener("pointerdown",()=>{if(hintEls.length)clearHint();if(stage.querySelector(".view.gf"))armHint()},true);
  /* right answer: sparkles at the drop place and a star flying to the counter */
  const COLS=["#ffd43b","#ff6b9d","#4dabf7","#69db7c","#ffa94d","#b197fc"];
  function sparkle(x,y){for(let i=0;i<16;i++){const s=D.createElement("div");s.className="gfsp";const a=i/16*Math.PI*2,r=70+Math.random()*50;
      s.style.cssText=`left:${x}px;top:${y}px;background:${COLS[i%6]};--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r}px`;D.body.appendChild(s);setTimeout(()=>s.remove(),850)}}
  function flyStar(x,y){const sn=D.getElementById("sn");if(!sn)return;const t=sn.getBoundingClientRect(),s=D.createElement("img");s.className="gfstar";
    s.src=typeof A==="function"?A("r_star"):"img/approved/reward-star.webp";s.style.left=x+"px";s.style.top=y+"px";D.body.appendChild(s);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.left=(t.left+t.width/2)+"px";s.style.top=(t.top+t.height/2)+"px";s.style.transform="scale(.5) rotate(200deg)";s.style.opacity=0}));setTimeout(()=>s.remove(),1000)}
  let lastDrop=null;D.addEventListener("pointerup",e=>{lastDrop=[e.clientX,e.clientY]},true);
  const _good=good;good=function(msg,l){const r=_good(msg,l);try{const v=stage.querySelector(".view.gf");if(v){
      const t=[...v.querySelectorAll(".tg.good,.tg")].sort((a,b)=>{const p=lastDrop||[0,0],da=a.getBoundingClientRect(),db=b.getBoundingClientRect();
        return Math.hypot(da.left+da.width/2-p[0],da.top+da.height/2-p[1])-Math.hypot(db.left+db.width/2-p[0],db.top+db.height/2-p[1])})[0];
      if(t){const q=t.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;t.classList.remove("gfpop");void t.offsetWidth;t.classList.add("gfpop");sparkle(x,y);flyStar(x,y)}armHint()}}catch(e){}return r};
  /* a game opened straight from the link starts before this file loads: give its first round the same upgrades */
  try{if(typeof CUR!=="undefined"&&CUR&&SC[CUR.id])scene(SC[CUR.id]);const v0=stage.querySelector(".view");if(v0&&v0.querySelector(".its .it")){v0.classList.add("gf");armHint()}}catch(e){}
  /* leaving a game stops the hint */
  addEventListener("hashchange",clearHint);
})();
