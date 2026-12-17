/* 스크랩 공통 도구 (common-kit.js)
   - 사진·내용 가리기: 모든 페이지 위쪽 막대에 버튼. html.scrap-hide 가 켜지면 사진은 흐리게, .scrap-secret 글은 흐리게. 기기마다 기억(scrap-hide).
   - 처음 안내 말풍선: SCRAP_COMMON.coach(키, 단계들) — 페이지마다 처음 한 번만. 첫 화면의 '안내 다시 보기'로 초기화(scrap-coach).
   - 앱 설치·오프라인: 서비스워커(sw.js) 등록. 새 버전이 올라오면 아래에 안내. */
(function(){
if(window.SCRAP_COMMON)return;
const d=document,root=d.documentElement;
const me=d.currentScript&&d.currentScript.src||"";
const BASE=me?me.replace(/kit\/common-kit\.js.*$/,""):"/";
const ls={get(k,f){try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v)}catch(e){return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- 스타일 ---------- */
const css=`
html.scrap-hide img:not(.scrap-keep),html.scrap-hide video,html.scrap-hide .scrap-img{filter:blur(22px) saturate(.6)!important;transition:filter .2s}
html.scrap-hide .scrap-img{overflow:hidden}
html.scrap-hide .scrap-secret{filter:blur(5px)!important;user-select:none}
html.scrap-hide .scrap-secret:hover{filter:blur(3px)!important}
.sc-hide{height:36px;min-width:36px;padding:0 9px;border-radius:10px;border:1px solid var(--line2,#e2e2e5);background:var(--card,#fff);color:var(--ink,#18181b);font-size:15px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
.sc-hide[aria-pressed=true]{background:var(--ink,#18181b);color:var(--card,#fff);border-color:var(--ink,#18181b)}
.sc-ring{position:fixed;z-index:2147483000;border-radius:12px;box-shadow:0 0 0 9999px rgba(10,8,20,.5);pointer-events:none;transition:all .22s}
.sc-coach{position:fixed;z-index:2147483001;background:#fff;color:#18181b;border-radius:14px;padding:12px 14px;width:min(290px,88vw);box-shadow:0 14px 34px rgba(0,0,0,.28);font:13px/1.6 'Noto Sans KR',system-ui,sans-serif;transition:top .22s,left .22s}
.sc-coach b{display:block;font-size:14px;margin-bottom:3px}
.sc-coach p{margin:0 0 10px;color:#52525b}
.sc-coach .r{display:flex;align-items:center;gap:6px}.sc-coach .r span{flex:1;color:#a1a1aa;font-size:12px}
.sc-coach button{border:1px solid #e2e2e5;background:#fff;color:#18181b;border-radius:9px;padding:5px 11px;font:inherit;font-size:12.5px;cursor:pointer}
.sc-coach button.k{background:#18181b;color:#fff;border-color:#18181b;font-weight:700}
.sc-upd{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147482000;background:#18181b;color:#fff;border-radius:14px;padding:9px 10px 9px 15px;display:flex;align-items:center;gap:10px;font:13px 'Noto Sans KR',system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.25);max-width:calc(100vw - 24px)}
.sc-upd button{border:none;border-radius:9px;padding:6px 11px;font:inherit;font-weight:700;cursor:pointer;background:#fff;color:#18181b}
.sc-upd button.x{background:transparent;color:#fff;opacity:.7;font-weight:400;padding:6px}
html.L-mo .sc-upd{bottom:84px}
@media print{.sc-hide,.sc-upd{display:none!important}}`;
const st=d.createElement("style");st.textContent=css;(d.head||root).appendChild(st);
/* ---------- 첫 화면과 같은 종이·책장 디자인 (첫 화면 제외 모든 사이트) ----------
   바탕·카드·선·글자색을 따뜻한 종이 톤으로, 로고·큰 제목은 세리프(Gowun Batang)로,
   포인트색은 첫 화면 카드 색(사이트별)으로 맞춰요. 본문 글꼴·크기와 결과물(미리보기·템플릿)은 그대로예요. */
const SITE_ACC=[[/\/log\//,"#2F3F5E"],[/\/persona\//,"#556B4F"],[/\/html\//,"#9C6E22"],[/\/widget\//,"#644456"],[/\/archive\//,"#355955"],[/\/profile\//,"#6F5435"],[/excerpt\.html/,"#7E2F2B"]];
const siteAcc=(SITE_ACC.find(([re])=>re.test(location.pathname))||[])[1];
if(siteAcc){
  root.classList.add("sc-paper");root.style.setProperty("--site",siteAcc);
  if(/\/persona\//.test(location.pathname))root.classList.add("sc-paper-p");
  if(!d.querySelector('link[href*="Gowun+Batang"]')){const l=d.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap";(d.head||root).appendChild(l)}
  /* A · 책갈피 서재: 종이 톤 + 반투명 그림자 + 사이트별 책갈피 리본. 야간은 '밤의 종이'. */
  const paper=`
html.sc-paper:not(.ui-dark){--page:#f7f7f8;--card:#ffffff;--ink:#18181b;--sub:#71717a;--faint:#a1a1aa;--line:#e7e7ea;--line2:#dcdce0;--soft:#efeff1;--code:#fafafa;--paper:#ffffff;--acc:var(--site);--accs:color-mix(in srgb,var(--site) 11%,#fff)}
html.sc-paper.ui-dark{--page:#191714;--card:#24211D;--ink:#EEE8DE;--sub:#A79F92;--faint:#7D766B;--line:#2F2B26;--line2:#3B362F;--soft:#2B2722;--code:#1E1B18;--acc:color-mix(in srgb,var(--site) 62%,#fff);--accs:color-mix(in srgb,var(--site) 26%,#24211D)}
html.sc-paper-p:not(.ui-dark){--bg:#f7f7f8;--paper:#fafafa;--surface:#ffffff;--muted:#71717a;--rule:#dcdce0;--dash:#e7e7ea;--accent:#18181b}
html.sc-paper-p.ui-dark{--bg:#191714;--paper:#1E1B18;--surface:#24211D;--muted:#A79F92;--rule:#3B362F;--dash:#2F2B26;--accent:#EEE8DE}
html.sc-paper body{background-color:var(--page);background-image:none}
html.sc-paper-p body{background-color:var(--bg)}
html.sc-paper:not(.ui-dark) .appbar{background:rgba(247,247,248,.92);box-shadow:0 1px 0 rgba(24,24,27,.07)}
html.sc-paper.ui-dark .appbar{background:rgba(25,23,20,.94);box-shadow:0 1px 0 rgba(238,232,222,.07)}
html.sc-paper .appbar::after{display:none}
html.sc-paper .logo{font-family:'Gowun Batang','Noto Serif KR','Nanum Myeongjo',serif!important;font-size:18px!important;font-weight:700!important;letter-spacing:-.3px!important}
html.sc-paper .logo i{width:13px!important;height:19px!important;border-radius:1px!important;background:var(--acc)!important;box-shadow:none!important;clip-path:polygon(0 0,100% 0,100% 100%,50% 74%,0 100%)}
html.sc-paper .logo i::before,html.sc-paper .logo i::after{display:none!important}
html.sc-paper .svc a.on{position:relative;background:transparent!important;color:var(--ink)!important}
html.sc-paper .svc a.on::before{content:'';position:absolute;left:50%;top:-11px;width:7px;height:13px;margin-left:-3.5px;border-radius:0 0 2px 2px;background:var(--acc)}
html.sc-paper .ch-box h1,html.sc-paper-p .who h1{font-family:'Gowun Batang','Noto Serif KR','Nanum Myeongjo',serif!important;letter-spacing:-.6px}
html.sc-paper .sk-bar button,html.sc-paper .appbar button,html.sc-paper .seg{border-radius:10px}
html.sc-paper :is(.ib,.btn,.chip){transition:transform 140ms cubic-bezier(.23,1,.32,1),background-color 160ms ease,border-color 160ms ease,color 160ms ease}
html.sc-paper :is(.ib,.btn,.chip):active{transform:scale(.97)}
@media (prefers-reduced-motion:reduce){html.sc-paper :is(.ib,.btn,.chip){transition:none}html.sc-paper :is(.ib,.btn,.chip):active{transform:none}}`;
  const st2=d.createElement("style");st2.id="sc-paper";st2.textContent=paper;(d.head||root).appendChild(st2);
}
/* ---------- 저장 도장: 이미지를 저장하면 화면 구석에 '저장했어요' 도장이 찍혀요 ---------- */
const stampCss=`.sc-stamp{position:fixed;right:22px;bottom:calc(30px + env(safe-area-inset-bottom));z-index:95;pointer-events:none;width:138px;box-sizing:border-box;padding:12px 8px 10px;text-align:center;border-radius:10px;color:#8E2F28;background:rgba(255,255,255,.95);box-shadow:inset 0 0 0 2.5px #8E2F28,inset 0 0 0 5px rgba(255,255,255,.95),inset 0 0 0 6px #8E2F28,0 10px 30px -14px rgba(35,32,28,.45);font-family:'Gowun Batang','Noto Serif KR',serif;font-weight:700;font-size:17px;letter-spacing:.06em;line-height:1.35;opacity:0;transform:rotate(-7deg) scale(1.45);transition:transform 260ms cubic-bezier(.34,1.56,.64,1),opacity 120ms ease}
.sc-stamp small{display:block;font-family:'Noto Sans KR',system-ui,sans-serif;font-weight:500;font-size:11.5px;letter-spacing:0}
.sc-stamp.on{opacity:1;transform:rotate(-7deg) scale(1)}
.sc-stamp.off{opacity:0;transform:rotate(-7deg) scale(.96);transition:transform 200ms ease,opacity 200ms ease}
html.ui-dark .sc-stamp{color:#D98A7C;background:rgba(25,23,20,.94);box-shadow:inset 0 0 0 2.5px #D98A7C,inset 0 0 0 5px rgba(25,23,20,.94),inset 0 0 0 6px #D98A7C,0 10px 30px -14px rgba(0,0,0,.7)}
html.L-mo .sc-stamp{bottom:calc(96px + env(safe-area-inset-bottom))}
@media (prefers-reduced-motion:reduce){.sc-stamp,.sc-stamp.off{transition:opacity 120ms ease;transform:rotate(-7deg)}}`;
let stampEl=null,stampT=0;
function stamp(title,sub){
  if(!stampEl){const st3=d.createElement("style");st3.textContent=stampCss;(d.head||root).appendChild(st3);stampEl=d.createElement("div");stampEl.className="sc-stamp";stampEl.setAttribute("role","status");stampEl.setAttribute("aria-live","polite");d.body.appendChild(stampEl)}
  stampEl.innerHTML="";stampEl.appendChild(d.createTextNode(title||"저장했어요"));if(sub){const s=d.createElement("small");s.textContent=sub;stampEl.appendChild(s)}
  stampEl.classList.remove("on","off");void stampEl.offsetWidth;stampEl.classList.add("on");
  clearTimeout(stampT);stampT=setTimeout(()=>{stampEl.classList.add("off");stampEl.classList.remove("on")},1900)}


/* ---------- 가리기 ---------- */
let hid=ls.get("scrap-hide",0)===1;
function applyHide(){root.classList.toggle("scrap-hide",hid);d.querySelectorAll(".sc-hide").forEach(b=>{b.setAttribute("aria-pressed",hid);b.title=hid?"가린 것 다시 보기":"사진·내용 가리기";b.innerHTML=hid?'<svg class="sic" viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.1 4M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>':'<svg class="sic" viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'})}
function setHide(v,quiet){hid=!!v;ls.set("scrap-hide",hid?1:0);applyHide();if(!quiet)note(hid?"사진과 프롬 내용을 가렸어요 · 다시 누르면 보여요":"가린 것을 다시 보여 줘요");try{dispatchEvent(new CustomEvent("scrap-hide",{detail:hid}))}catch(e){}}
applyHide();
addEventListener("storage",e=>{if(e.key==="scrap-hide"){hid=ls.get("scrap-hide",0)===1;applyHide()}});
function mountHide(){if(d.querySelector(".sc-hide")||window.__noHideBtn)return;
  const bar=d.querySelector(".appbar .top-in")||d.querySelector(".appbar");if(!bar)return;
  const b=d.createElement("button");b.type="button";b.className="sc-hide";b.setAttribute("aria-label","사진·내용 가리기");b.onclick=()=>setHide(!hid);
  const th=bar.querySelector("#themeBtn,#uiBtn,.uipop");const sp=bar.querySelector(".sp");
  if(th&&th.parentNode===bar)bar.insertBefore(b,th);else if(sp&&sp.nextSibling)bar.insertBefore(b,sp.nextSibling);else bar.appendChild(b);applyHide()}

/* ---------- 처음 안내 ---------- */
let CO=null;
function vis(el){if(!el)return false;const r=el.getBoundingClientRect();if(!(r.width>0&&r.height>0))return false;const cs=getComputedStyle(el);return cs.visibility!=="hidden"&&cs.display!=="none"}
function pick(s){if(typeof s==="function")return s();const list=[].concat(s);for(const q of list){const els=d.querySelectorAll(q);for(const el of els)if(vis(el))return el}return null}
function coachEnd(done){if(!CO)return;const k=CO.key;CO.ring.remove();CO.box.remove();removeEventListener("resize",CO.rs);removeEventListener("keydown",CO.kd);CO=null;
  const seen=ls.get("scrap-coach",{});seen[k]=1;ls.set("scrap-coach",seen);if(done)note("안내를 끝냈어요 · 첫 화면의 ‘안내 다시 보기’로 또 볼 수 있어요")}
function coachDraw(){if(!CO)return;const steps=CO.steps;let el=null;
  while(CO.i<steps.length&&!(el=pick(steps[CO.i].s)))CO.i++;
  if(CO.i>=steps.length){coachEnd(true);return}
  const s=steps[CO.i];try{el.scrollIntoView({block:"center",inline:"nearest"})}catch(e){}
  requestAnimationFrame(()=>{if(!CO)return;const r=el.getBoundingClientRect(),p=6,ring=CO.ring,box=CO.box;
    Object.assign(ring.style,{left:r.left-p+"px",top:r.top-p+"px",width:r.width+p*2+"px",height:r.height+p*2+"px"});
    const n=steps.length,last=CO.i===n-1;
    box.innerHTML=`<b>${s.t}</b><p>${s.d}</p><div class="r"><span>${CO.i+1} / ${n}</span><button type="button" data-c="skip">건너뛰기</button>${CO.i?`<button type="button" data-c="prev">이전</button>`:""}<button type="button" class="k" data-c="next">${last?"끝":"다음"}</button></div>`;
    const bw=box.offsetWidth,bh=box.offsetHeight;let top=r.bottom+14;if(top+bh>innerHeight-10)top=r.top-bh-14;if(top<10)top=Math.min(innerHeight-bh-10,10);
    const left=Math.min(Math.max(10,r.left+r.width/2-bw/2),innerWidth-bw-10);box.style.left=left+"px";box.style.top=top+"px";box.querySelector(".k").focus({preventScroll:true})})}
function coach(key,steps,opt){opt=opt||{};if(CO)return false;if(navigator.webdriver&&!opt.force&&!window.__coachTest)return false;const seen=ls.get("scrap-coach",{});if(!opt.force&&(seen[key]||seen.__off))return false;
  if(!steps||!steps.length)return false;
  const ring=d.createElement("div");ring.className="sc-ring";const box=d.createElement("div");box.className="sc-coach";box.setAttribute("role","dialog");box.setAttribute("aria-label","기능 안내");
  d.body.append(ring,box);CO={key,steps,i:0,ring,box,rs:()=>coachDraw(),kd:e=>{if(e.key==="Escape")coachEnd(false)}};
  box.onclick=e=>{const c=e.target.closest("[data-c]");if(!c)return;const v=c.dataset.c;if(v==="skip")coachEnd(false);else if(v==="prev"){CO.i=Math.max(0,CO.i-1);coachDraw()}else{CO.i++;coachDraw()}};
  addEventListener("resize",CO.rs);addEventListener("keydown",CO.kd);coachDraw();return true}
function coachLater(key,steps,delay){const seen=ls.get("scrap-coach",{});if(seen[key]||seen.__off)return;setTimeout(()=>{if(d.querySelector(".ov.on,.modal.on,.modal.open,#ov.open,.dlg.on"))return;coach(key,steps)},delay||900)}
function coachReset(){ls.set("scrap-coach",{})}

/* ---------- 작은 알림 ---------- */
let nT=0,nEl=null;
function note(msg,act){if(nEl)nEl.remove();clearTimeout(nT);const n=d.createElement("div");n.className="sc-upd";n.setAttribute("role","status");
  n.innerHTML=`<span></span>${act?`<button type="button" class="go"></button>`:""}<button type="button" class="x" aria-label="닫기">✕</button>`;n.querySelector("span").textContent=msg;
  if(act){n.querySelector(".go").textContent=act.label;n.querySelector(".go").onclick=()=>{n.remove();act.run()}}
  n.querySelector(".x").onclick=()=>n.remove();d.body.appendChild(n);nEl=n;if(!act)nT=setTimeout(()=>n.remove(),2600)}

/* ---------- 서비스워커 ---------- */
function sw(){try{swGo()}catch(e){}}
function swGo(){if(window.top!==window.self||navigator.webdriver)return;if(!("serviceWorker" in navigator)||!/^https?:$/.test(location.protocol)||window.__noSW)return;
  const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register(BASE+"sw.js",{scope:BASE}).then(reg=>{
    reg.addEventListener("updatefound",()=>{const w=reg.installing;if(!w)return;w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)note("스크랩 새 버전이 있어요",{label:"새로고침",run:()=>location.reload()})})});
    setInterval(()=>{try{reg.update()}catch(e){}},30*60*1000)}).catch(()=>{});
  addEventListener("online",()=>note("다시 연결됐어요"));addEventListener("offline",()=>note("인터넷이 끊겼어요 · 저장해 둔 화면으로 계속 쓸 수 있어요"));void had}

function boot(){mountHide();sw()}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
/* 선 아이콘 공통 모양 */
{const st4=d.createElement("style");st4.textContent=".sic{display:inline-block;flex:none;vertical-align:-.2em;width:1.15em;height:1.15em}";(d.head||root).appendChild(st4)}
window.SCRAP_COMMON={coach,coachLater,coachReset,setHide,isHidden:()=>hid,note,mountHide,BASE,stamp};
})();
