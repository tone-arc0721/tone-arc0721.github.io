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
.sc-coach{position:fixed;z-index:2147483001;background:var(--card,#fff);color:var(--ink,#172033);border:1px solid var(--line,#DCE4EF);border-radius:16px;padding:12px 14px;width:min(290px,88vw);box-shadow:0 14px 34px rgba(0,0,0,.28);font:13px/1.6 'Pretendard','Noto Sans KR',system-ui,sans-serif;transition:top .22s,left .22s}
.sc-coach b{display:block;font-size:14px;margin-bottom:3px}
.sc-coach p{margin:0 0 10px;color:var(--sub,#526176)}
.sc-coach .r{display:flex;align-items:center;gap:6px}.sc-coach .r span{flex:1;color:#a1a1aa;font-size:12px}
.sc-coach button{border:1px solid var(--line2,#C4D0E0);background:var(--card,#fff);color:var(--ink,#172033);border-radius:10px;padding:5px 11px;font:inherit;font-size:12.5px;cursor:pointer}
.sc-coach button.k{background:#4F46E5;color:#fff;border-color:#4F46E5;font-weight:700}
.sc-upd{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147482000;background:#172033;color:#fff;border-radius:999px;padding:9px 10px 9px 15px;display:flex;align-items:center;gap:10px;font:13px 'Pretendard','Noto Sans KR',system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.25);max-width:calc(100vw - 24px)}
.sc-upd button{border:none;border-radius:999px;padding:6px 11px;font:inherit;font-weight:700;cursor:pointer;background:#fff;color:#18181b}
.sc-upd button.x{background:transparent;color:#fff;opacity:.7;font-weight:400;padding:6px}
html.L-mo .sc-upd{bottom:84px}
@media print{.sc-hide,.sc-upd{display:none!important}}`;
const st=d.createElement("style");st.textContent=css;(d.head||root).appendChild(st);
/* ---------- 소프트 SaaS 디자인 (모든 페이지 공통) ----------
   연한 청회색 바탕 + 흰 둥근 카드 + 부드러운 그림자 + 인디고 강조 하나.
   라이트·다크·시스템 모드는 scrap-ui 키 하나로 공유하고(예전 excerpt-ui 이관),
   각 페이지 head의 인라인 스크립트가 첫 페인트 전에 ui-dark를 적용해요.
   결과물 영역(발췌 시트·프로필 시트·아카이브 템플릿·미리보기 내부)은 건드리지 않아요. */
root.classList.add("sc-saas");
if(!d.querySelector('link[href*="pretendard"]')){const l=d.createElement("link");l.rel="stylesheet";l.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css";(d.head||root).appendChild(l)}
const saasCss=`
html.sc-saas{--page:#EEF2F7;--page2:#E6EBF2;--card:#FFFFFF;--paper:#FFFFFF;--surface:#FFFFFF;--bg:#EEF2F7;--ink:#101828;--sub:#475467;--muted:#475467;--faint:#667085;--line:#EAECF0;--line2:#D0D5DD;--rule:#D0D5DD;--dash:#EAECF0;--soft:#F2F4F7;--acc:#4F46E5;--accent:#4F46E5;--on-accent:#FFFFFF;--accs:#EEF2FF;--code:#F9FAFB;--tile:#3730A3;--tilesub:#DDE1FF;--wood:#D0D5DD;--bub:#F2F4F7;--bubme:#EEF2FF;--chip-bg:#F2F4F7;--chip-fg:#344054;--code-bg:#101828;--code-fg:#EAECF0;--sc-shadow:0 1px 2px rgba(16,24,40,.06),0 1px 3px rgba(16,24,40,.08);color-scheme:light;--acc:#18181B;--accent:#18181B;--acc-h:#000000;--accs:#EAECF0;--acc-t:#101828;--acc-rgb:24,24,27;--aur-rgb:100,116,139;--acc2-rgb:148,163,184;--on-accent:#FFFFFF;--tile:#18181B;--tilesub:#E4E4E7;--bubme:#EAECF0}
html.sc-saas.ui-dark{--page:#0C1222;--page2:#111A2E;--card:#161F33;--paper:#131C2F;--surface:#161F33;--bg:#0C1222;--ink:#F2F4F7;--sub:#C3CAD6;--muted:#C3CAD6;--faint:#98A2B3;--line:#24314D;--line2:#33415F;--rule:#33415F;--dash:#24314D;--soft:#1B2640;--acc:#818CF8;--accent:#818CF8;--on-accent:#141433;--accs:#262B52;--code:#111A2E;--tile:#262B52;--tilesub:#C7CCFF;--wood:#33415F;--bub:#1B2640;--bubme:#262B52;--chip-bg:#1B2640;--chip-fg:#C3CAD6;--code-bg:#080D19;--code-fg:#D0D5DD;--sc-shadow:0 1px 2px rgba(0,0,0,.4),0 1px 3px rgba(0,0,0,.45);color-scheme:dark;--acc:#F2F4F7;--accent:#F2F4F7;--acc-h:#FFFFFF;--accs:#2A3550;--acc-t:#F2F4F7;--acc-rgb:148,163,184;--aur-rgb:100,116,139;--acc2-rgb:148,163,184;--on-accent:#101828;--tile:#2A3550;--tilesub:#E4E4E7;--bubme:#2A3550}
html.sc-saas[data-acc="teal"]{--acc:#0D9488;--accent:#0D9488;--acc-h:#0F766E;--accs:#E6F7F5;--acc-t:#0F766E;--acc-rgb:13,148,136;--aur-rgb:20,184,166;--acc2-rgb:56,189,248;--on-accent:#FFFFFF;--tile:#115E59;--tilesub:#CCFBF1;--bubme:#E6F7F5}html.sc-saas.ui-dark[data-acc="teal"]{--acc:#2DD4BF;--accent:#2DD4BF;--acc-h:#5EEAD4;--accs:#163C42;--acc-t:#99F6E4;--acc-rgb:20,184,166;--aur-rgb:20,184,166;--acc2-rgb:14,165,233;--on-accent:#06201E;--tile:#163C42;--tilesub:#99F6E4;--bubme:#163C42}
html.sc-saas[data-acc="ink"]{--acc:#18181B;--accent:#18181B;--acc-h:#000000;--accs:#EAECF0;--acc-t:#101828;--acc-rgb:24,24,27;--aur-rgb:100,116,139;--acc2-rgb:148,163,184;--on-accent:#FFFFFF;--tile:#18181B;--tilesub:#E4E4E7;--bubme:#EAECF0}html.sc-saas.ui-dark[data-acc="ink"]{--acc:#F2F4F7;--accent:#F2F4F7;--acc-h:#FFFFFF;--accs:#2A3550;--acc-t:#F2F4F7;--acc-rgb:148,163,184;--aur-rgb:100,116,139;--acc2-rgb:148,163,184;--on-accent:#101828;--tile:#2A3550;--tilesub:#E4E4E7;--bubme:#2A3550}

html.sc-saas body{background-color:var(--page);background-image:none;color:var(--ink);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif}
html.sc-saas body::before{display:none}
html.sc-saas ::selection{background:var(--accs)}
html.sc-saas :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
/* 상단 바 · 로고 · 내비 */
html.sc-saas .appbar{background:rgba(255,255,255,.86);backdrop-filter:blur(14px) saturate(1.15);-webkit-backdrop-filter:blur(14px) saturate(1.15);border-bottom:1px solid var(--line);box-shadow:0 8px 28px -24px rgba(23,32,51,.45)}
html.sc-saas.ui-dark .appbar{background:rgba(14,20,32,.88);box-shadow:0 8px 28px -24px rgba(0,0,0,.9)}
html.sc-saas .appbar::after{display:none}
html.sc-saas .top-in{max-width:1440px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:10px 16px;min-width:0}
html.sc-saas .top-in>*{flex:none}
html.sc-saas .top-in .sp{flex:1 1 auto}
html.sc-saas .logo{font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif!important;font-weight:800;font-size:16.5px;letter-spacing:-.4px;color:var(--ink);text-decoration:none;display:flex;align-items:center;gap:9px}
html.sc-saas .logo a{color:inherit;text-decoration:none;display:flex;align-items:center;gap:9px}
html.sc-saas .logo i{width:25px!important;height:25px!important;border-radius:8px!important;background:linear-gradient(145deg,var(--acc),var(--acc-h))!important;clip-path:none!important;box-shadow:0 6px 16px -8px rgba(var(--acc-rgb),.8);position:relative;display:inline-block;flex:none}
html.sc-saas .logo i::before{content:'';position:absolute;left:6px;right:6px;top:8px;height:2.5px;border-radius:2px;background:#fff}
html.sc-saas .logo i::after{content:'';position:absolute;left:6px;right:10px;top:14px;height:2.5px;border-radius:2px;background:rgba(255,255,255,.75);border:0;transform:none}
html.sc-saas .logo-sub{color:var(--sub);font-weight:600}
html.sc-saas .svc{display:flex;align-items:center;gap:2px;background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:3px;margin:0;min-width:0}
html.sc-saas .svc a{flex:0 0 auto;padding:6px 11px;border-radius:999px;font-size:13px;font-weight:600;color:var(--sub);text-decoration:none;white-space:nowrap;transition:background .15s,color .15s}
html.sc-saas .svc a:hover{color:var(--ink)}
html.sc-saas .svc a.on,html.sc-saas .svc a[aria-current="page"]{background:var(--card);color:var(--acc-h);box-shadow:0 1px 4px rgba(23,32,51,.14)}
html.sc-saas.ui-dark .svc a.on,html.sc-saas.ui-dark .svc a[aria-current="page"]{background:#2A3B5C;color:var(--acc-t);box-shadow:none}
/* 버튼 · 칩 · 세그먼트 */
html.sc-saas :is(.ib,.tbtn,.btn,.sc-hide,.sc-font,.sc-mode-btn){border-radius:12px;border:1px solid var(--line2);background:var(--card);color:var(--ink);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;transition:background .15s,border-color .15s,color .15s,transform .12s}
html.sc-saas :is(.ib,.tbtn,.btn,.sc-hide,.sc-font,.sc-mode-btn):hover{border-color:var(--acc);color:var(--acc)}
html.sc-saas :is(.ib,.tbtn,.btn,.chip):active{transform:scale(.97)}
html.sc-saas :is(.ib.dk,.ib.ink,.btn.k,.btn.a,.btn.dark,.tbtn.dark){background:var(--acc);border-color:var(--acc);color:#fff;font-weight:700;box-shadow:0 8px 20px -12px rgba(var(--acc-rgb),.9)}
html.sc-saas :is(.ib.dk,.ib.ink,.btn.k,.btn.a,.btn.dark,.tbtn.dark):hover{background:var(--acc-h);border-color:var(--acc-h);color:var(--on-accent)}
html.sc-saas.ui-dark :is(.ib.dk,.ib.ink,.btn.k,.btn.a,.btn.dark,.tbtn.dark){background:var(--acc);border-color:var(--acc)}
html.sc-saas.ui-dark :is(.ib.dk,.ib.ink,.btn.k,.btn.a,.btn.dark,.tbtn.dark):hover{background:var(--acc);border-color:var(--acc)}
html.sc-saas .btn.ghost{background:var(--soft);border-color:transparent;color:var(--ink)}
html.sc-saas .chip{border-radius:999px;border:1px solid var(--line2);background:var(--card);color:var(--ink);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif}
html.sc-saas .chip:hover{border-color:var(--acc);color:var(--acc)}
html.sc-saas :is(.chip.on,.chip[aria-pressed="true"],.chip.tg[aria-pressed="true"]){background:var(--acc);border-color:var(--acc);color:#fff;font-weight:700}
html.sc-saas.ui-dark :is(.chip.on,.chip[aria-pressed="true"],.chip.tg[aria-pressed="true"]){background:var(--acc);border-color:var(--acc);color:#fff}
html.sc-saas .seg{background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:3px;gap:2px}
html.sc-saas .seg button{border-radius:999px;color:var(--sub);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif}
html.sc-saas .seg button:hover{color:var(--ink)}
html.sc-saas .seg button.on,html.sc-saas .seg button[aria-pressed="true"]{background:var(--card);color:var(--acc-h);font-weight:700;box-shadow:0 1px 4px rgba(23,32,51,.14)}
html.sc-saas.ui-dark .seg button.on,html.sc-saas.ui-dark .seg button[aria-pressed="true"]{background:#2A3B5C;color:var(--acc-t);box-shadow:none}
html.sc-saas .sc-hide[aria-pressed="true"]{background:var(--acc);border-color:var(--acc);color:#fff}
/* 입력 */
html.sc-saas :is(input[type=text],input[type=search],input[type=number],input[type=date],select){border:1px solid var(--line2);border-radius:12px;background:var(--card);color:var(--ink);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif}
html.sc-saas :is(input[type=text],input[type=search],input[type=number],input[type=date],select):focus{border-color:var(--acc);outline:2px solid var(--accs);outline-offset:0}
html.sc-saas input[type=search]{border-radius:999px}
html.sc-saas textarea{color:var(--ink)}
/* 카드 · 패널 (앱 셸만, 결과물 내부는 제외) */
html.sc-saas :is(.opt,.sec,.form,.lib,.read,.ed,.set,.out,.block,.note,.pdesign,.modal,.mbox,.big,.box,.aibox,.ep){border:1px solid var(--line);border-radius:18px;box-shadow:var(--sc-shadow)}
html.sc-saas :is(.list .item,.tcard,.tpl,.purbar){border-color:var(--line);border-radius:14px}
html.sc-saas .opt{--a:var(--acc);--ra:var(--acc);background:var(--card)}
html.sc-saas.ui-dark .opt{--a:#7C83FF;--ra:#7C83FF}
html.sc-saas .opt::before{background:var(--acc)}
html.sc-saas .opt:hover{border-color:var(--line2);box-shadow:0 18px 38px -24px rgba(23,32,51,.45)}
html.sc-saas .box h1,html.sc-saas .opt b,html.sc-saas .ch-box h1,html.sc-saas .who h1{font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;font-weight:800;letter-spacing:-.6px}
html.sc-saas .tag{background:var(--accs);color:var(--acc-h)}
html.sc-saas.ui-dark .tag{color:var(--acc-t)}
html.sc-saas .toast{background:var(--ink);color:var(--card);border-radius:999px;box-shadow:var(--sc-shadow)}
html.sc-saas.ui-dark .toast{background:#EDF2FA;color:#172033}
/* 다크에서 페이지별 옛 규칙 정리 */
html.sc-saas.ui-dark :is(.tbtn,.chip,textarea,input[type=text],select,input[type=color],.hexin,.item,.fmt,.tpl,.mbox,.iacts .att,.sp,.prof .side,.presets .pchip,.stkbar,.stkbar button,.sg.add,.tb-b,.ch-opt,.empty){background:var(--card);color:var(--ink)}
html.sc-saas.ui-dark .item.sel{background:var(--accs)}
html.sc-saas.ui-dark .stage{background-color:var(--page2);background-image:radial-gradient(var(--line) 1px,transparent 1px)}
html.sc-saas.ui-dark :is(.banner,.ill,.aipv){background:var(--soft)}
html.sc-saas.ui-dark .chooser{background:var(--page)}
html.sc-saas.L-mo .toolbar{background:rgba(255,255,255,.94);border-top:1px solid var(--line)}
html.sc-saas.ui-dark.L-mo .toolbar{background:rgba(14,20,32,.94)}
html.sc-saas .mtabs{background:var(--card);border-top:1px solid var(--line)}
/* 모드 메뉴 */
.sc-mode-btn{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 11px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.sc-mode-btn svg{display:block}
.sc-mode-menu{position:fixed;z-index:2147482600;background:var(--card,#fff);color:var(--ink,#172033);border:1px solid var(--line,#DCE4EF);border-radius:16px;box-shadow:0 18px 44px -18px rgba(23,32,51,.45);padding:6px;min-width:168px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif}
.sc-mode-menu p{margin:6px 10px 4px;font-size:11.5px;font-weight:700;color:var(--sub,#526176)}
.sc-mode-menu button{display:flex;align-items:center;gap:9px;width:100%;border:0;background:transparent;color:inherit;border-radius:11px;padding:9px 10px;font:inherit;font-size:13.5px;cursor:pointer;text-align:left}
.sc-mode-menu button:hover{background:var(--soft,#E7EDF6)}
.sc-mode-menu button[aria-pressed="true"]{background:var(--accs,#E7E8FF);font-weight:700}
.sc-mode-menu button em{margin-left:auto;font-style:normal;color:var(--acc,var(--acc))}
/* 반응형: 상단 바가 겹치거나 넘치지 않게 */
@media (max-width:980px){
  html.sc-saas .svc{flex:1 1 auto;overflow-x:auto;scrollbar-width:none}
  html.sc-saas .svc::-webkit-scrollbar{display:none}
  html.sc-saas .svc a{padding:6px 9px}
}
@media (max-width:760px){
  html.sc-saas .top-in{padding:9px 12px;gap:6px}
  html.sc-saas .logo-sub{display:none}
  html.sc-saas .lg{display:none}
  .sc-mode-btn .sc-mode-name{display:none}
  .sc-mode-btn{padding:0 9px}
}
@media (max-width:560px){
  html.sc-saas .logo span{display:none}
  html.sc-saas .logo{margin-right:0}
}
@media (prefers-reduced-motion:reduce){html.sc-saas :is(.ib,.tbtn,.btn,.chip,.opt){transition:none}html.sc-saas :is(.ib,.tbtn,.btn,.chip):active{transform:none}}
/* ---------- v2: Untitled UI 토큰 정돈 · 은은한 그라디언트 · 카드 호버 (scrap-design.css 기준) ---------- */
html.sc-saas body{background-image:radial-gradient(560px 300px at 12% 0%,rgba(var(--aur-rgb),.22),transparent 65%),radial-gradient(520px 280px at 88% 6%,rgba(var(--acc2-rgb),.17),transparent 65%),radial-gradient(460px 260px at 55% 30%,rgba(var(--aur-rgb),.12),transparent 70%),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");background-size:100% 620px,100% 620px,100% 620px,140px 140px;background-repeat:no-repeat,no-repeat,no-repeat,repeat;background-position:top center}
html.sc-saas.ui-dark body{background-image:radial-gradient(560px 300px at 12% 0%,rgba(var(--aur-rgb),.26),transparent 65%),radial-gradient(520px 280px at 88% 6%,rgba(var(--acc2-rgb),.16),transparent 65%),radial-gradient(460px 260px at 55% 30%,rgba(var(--aur-rgb),.13),transparent 70%),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")}
html.sc-saas .appbar{background:rgba(255,255,255,.82);backdrop-filter:blur(10px) saturate(1.1);-webkit-backdrop-filter:blur(10px) saturate(1.1);box-shadow:none}
html.sc-saas.ui-dark .appbar{background:rgba(22,31,51,.82);box-shadow:none}
html.sc-saas .logo i{border-radius:8px!important;background:var(--acc)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 2px 6px rgba(var(--acc-rgb),.4)}
html.sc-saas.ui-dark .logo i::before{background:var(--on-accent)}html.sc-saas.ui-dark .logo i::after{background:var(--on-accent)}
html.sc-saas .svc{background:transparent;border:0;padding:0;gap:2px}
/* 상단 메뉴는 모든 페이지에서 로고 바로 옆(왼쪽)에 붙어요 */
.top-in>.logo{margin-right:0!important}.top-in>.svc{margin-right:auto!important}.top-in>.logo .logo-sub{display:none!important}
html.sc-saas .svc a{border-radius:8px;font-size:13.5px;color:var(--sub);padding:7px 11px}
html.sc-saas .svc a:hover{color:var(--ink);background:rgba(16,24,40,.04)}
html.sc-saas .svc a.on,html.sc-saas .svc a[aria-current="page"],html.sc-saas.ui-dark .svc a.on,html.sc-saas.ui-dark .svc a[aria-current="page"]{background:var(--accs);color:var(--acc);box-shadow:none}
html.sc-saas.ui-dark .svc a:hover{background:rgba(242,244,247,.05)}
html.sc-saas :is(a,button,input,select,textarea,summary,[tabindex]):focus-visible{outline:none;box-shadow:0 0 0 4px rgba(var(--acc-rgb),.25)}
html.sc-saas :is(.ib,.tbtn,.btn,.sc-hide,.sc-font,.sc-mode-btn){border-radius:10px;border-color:var(--line2);box-shadow:0 1px 2px rgba(16,24,40,.05);transition:background .2s ease,border-color .2s ease,color .2s ease,box-shadow .2s ease,transform .2s ease}
html.sc-saas :is(.ib,.tbtn,.btn,.sc-hide,.sc-font,.sc-mode-btn):hover{border-color:var(--line2);color:var(--ink);background:var(--code)}
html.sc-saas :is(.ib.dk,.ib.ink,.btn.k,.btn.a,.btn.dark,.tbtn.dark,.sc-hide[aria-pressed="true"]){background:var(--acc);border-color:var(--acc);color:var(--on-accent);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 1px 2px rgba(16,24,40,.12)}
html.sc-saas :is(.ib.dk,.ib.ink,.btn.k,.btn.a,.btn.dark,.tbtn.dark):hover{background:var(--acc-h);border-color:var(--acc-h);color:var(--on-accent);transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 16px rgba(var(--acc-rgb),.35)}
html.sc-saas.ui-dark :is(.ib.dk,.ib.ink,.btn.k,.btn.a,.btn.dark,.tbtn.dark,.sc-hide[aria-pressed="true"]){background:var(--acc);border-color:var(--acc);color:var(--on-accent)}
html.sc-saas.ui-dark :is(.ib.dk,.ib.ink,.btn.k,.btn.a,.btn.dark,.tbtn.dark):hover{background:var(--acc-h);border-color:var(--acc-h);color:var(--on-accent)}
html.sc-saas.ui-dark :is(.ib,.tbtn,.btn,.sc-hide,.sc-font,.sc-mode-btn){box-shadow:none}
html.sc-saas .btn.ghost{background:var(--card);border-color:var(--line2);color:var(--sub)}
html.sc-saas :is(.chip.on,.chip[aria-pressed="true"],.chip.tg[aria-pressed="true"]),html.sc-saas.ui-dark :is(.chip.on,.chip[aria-pressed="true"],.chip.tg[aria-pressed="true"]){background:var(--acc);border-color:var(--acc);color:var(--on-accent)}
html.sc-saas .chip:hover{border-color:var(--line2);color:var(--ink);background:var(--code)}
html.sc-saas .seg{background:rgba(16,24,40,.05);border:1px solid var(--line);border-radius:12px;padding:3px;gap:3px}
html.sc-saas.ui-dark .seg{background:rgba(242,244,247,.06)}
html.sc-saas .seg button{border-radius:9px;font-weight:650;transition:background .2s ease,color .2s ease,box-shadow .2s ease}
html.sc-saas .seg button.on,html.sc-saas .seg button[aria-pressed="true"]{background:var(--card);color:var(--ink);font-weight:700;box-shadow:0 1px 3px rgba(16,24,40,.18),0 0 0 1px var(--line)}
html.sc-saas.ui-dark .seg button.on,html.sc-saas.ui-dark .seg button[aria-pressed="true"]{background:#24314D;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.4),0 0 0 1px #33415F}
html.sc-saas :is(input[type=text],input[type=search],input[type=number],input[type=date],select){border-radius:10px;border-color:var(--line2);box-shadow:0 1px 2px rgba(16,24,40,.05);transition:border-color .2s ease,box-shadow .2s ease}
html.sc-saas :is(input[type=text],input[type=search],input[type=number],input[type=date],select):focus{border-color:var(--acc);outline:none;box-shadow:0 0 0 4px rgba(var(--acc-rgb),.22)}
html.sc-saas input[type=search]{border-radius:10px}
html.sc-saas :is(.opt,.sec,.form,.lib,.read,.ed,.set,.out,.block,.note,.pdesign,.big,.aibox,.ep){border-radius:14px;box-shadow:var(--sc-shadow)}
html.sc-saas :is(.modal,.mbox){border-radius:16px;box-shadow:0 4px 8px -2px rgba(16,24,40,.10),0 20px 40px -8px rgba(16,24,40,.22)}
html.sc-saas :is(.list .item,.tcard,.tpl,.purbar){border-radius:10px}
html.sc-saas .tag{border-radius:999px;background:var(--accs);color:var(--acc);font-weight:650}
html.sc-saas .toast{border-radius:12px;background:#101828;color:#F9FAFB;box-shadow:0 12px 32px rgba(16,24,40,.35)}
html.sc-saas.ui-dark .toast{background:#F2F4F7;color:#101828}
html.sc-saas .opt{transition:transform .35s cubic-bezier(.22,.8,.32,1),box-shadow .35s ease,border-color .35s ease,background .4s ease}
html.sc-saas .opt:hover{transform:translateY(-4px);border-color:var(--line);box-shadow:0 4px 8px -2px rgba(16,24,40,.10),0 12px 24px -6px rgba(16,24,40,.14)}
html.sc-saas.ui-dark .opt:hover{box-shadow:0 4px 8px -2px rgba(0,0,0,.5),0 14px 28px -6px rgba(0,0,0,.55)}
html.sc-saas .opt .ic{width:40px;height:40px;border-radius:10px;background:var(--accs);color:var(--acc);border:0;box-shadow:inset 0 0 0 1px rgba(var(--acc-rgb),.14);transition:transform .35s ease}
html.sc-saas .opt:hover .ic{transform:scale(1.06)}
html.sc-saas .opt .go{color:var(--acc);font-weight:700}
html.sc-saas .opt b{font-weight:750}
html.sc-saas .opts>.opt::before{display:none}
html.sc-saas .opts>.opt{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:22px 22px 18px;min-height:0;border:1px solid var(--line)}
html.sc-saas .opts>.opt .body{display:flex;flex-direction:column;align-items:flex-start;gap:14px;flex:1}
html.sc-saas .opts>.opt .ic{display:grid;place-items:center;margin:0}
html.sc-saas .opts>.opt .ic svg{width:20px;height:20px}
html.sc-saas .opts>.opt .txt small{margin-top:6px}
html.sc-saas .opts>.opt .go{display:inline-flex;align-items:center;gap:4px;margin-top:16px;padding-top:0;font-size:13px;letter-spacing:0;text-transform:none}
html.sc-saas .opts>.opt .go .arw{display:inline-block;transition:transform .3s ease}
html.sc-saas .opts>.opt:hover .go .arw{transform:translateX(3px)}
html.sc-saas .opts>.opt .tag{vertical-align:3px}
@media (max-width:640px){html.sc-saas .opts>.opt{padding:16px 16px 14px}html.sc-saas .opts>.opt .body{flex-direction:row;align-items:center;gap:14px}html.sc-saas .opts>.opt .go{display:none}}
@keyframes scReveal{from{transform:translateY(22px) scale(.99)}to{transform:none}}
html.sc-saas .opts>.opt{animation:scReveal .65s cubic-bezier(.22,.8,.32,1) both}
html.sc-saas .opts>.opt:nth-child(2){animation-delay:55ms}html.sc-saas .opts>.opt:nth-child(3){animation-delay:110ms}html.sc-saas .opts>.opt:nth-child(4){animation-delay:165ms}html.sc-saas .opts>.opt:nth-child(5){animation-delay:220ms}html.sc-saas .opts>.opt:nth-child(6){animation-delay:275ms}html.sc-saas .opts>.opt:nth-child(7){animation-delay:330ms}html.sc-saas .opts>.opt:nth-child(n+8){animation-delay:385ms}
@media (hover:none){html.sc-saas .opt:hover{transform:none}html.sc-saas .opt:hover .ic{transform:none}}
@media (prefers-reduced-motion:reduce){html.sc-saas .opts>.opt{animation:none}html.sc-saas :is(.opt,.opt .ic,.ib,.tbtn,.btn){transition:none!important}html.sc-saas .opt:hover,html.sc-saas .opt:hover .ic,html.sc-saas :is(.ib,.btn,.tbtn):hover{transform:none}}
@media print{.sc-mode-btn,.sc-mode-menu{display:none!important}}`;
{const st2=d.createElement("style");st2.id="sc-saas";st2.textContent=saasCss;(d.head||root).appendChild(st2)}

/* ---------- 화면 모드 (라이트 · 다크 · 시스템) ---------- */
const UI_MODES=[["system","시스템"],["light","라이트"],["dark","다크"]];
const UI_ICON={
  system:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  light:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  dark:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'};
const uiLabel=u=>(UI_MODES.find(m=>m[0]===u)||UI_MODES[0])[1];
function uiPref(){if(window.__uiPref)return window.__uiPref();
  let u=null;try{u=localStorage.getItem("scrap-ui")||localStorage.getItem("excerpt-ui")}catch(e){}
  return u==="light"||u==="dark"||u==="system"?u:"system"}
function syncUi(){
  const u=uiPref(),dk=root.classList.contains("ui-dark");
  const m=d.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",dk?"#0E1420":"#EEF2F7");
  d.querySelectorAll("[data-ui]").forEach(b=>{const on=b.dataset.ui===u;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  const tb=d.querySelector("#themeBtn");
  if(tb){tb.innerHTML=UI_ICON[u]+'<span class="sc-mode-name">'+uiLabel(u)+'</span>';
    tb.title="화면 모드: "+uiLabel(u)+" · 눌러서 바꾸기";tb.setAttribute("aria-label",tb.title)}
}
function setUiMode(u,opt){
  opt=opt||{};if(!UI_MODES.some(m=>m[0]===u))u="system";
  try{localStorage.setItem("scrap-ui",u);localStorage.setItem("excerpt-ui",u)}catch(e){}
  if(window.__applyUI)window.__applyUI();syncUi();
  try{dispatchEvent(new CustomEvent("scrap-ui",{detail:{mode:u,dark:root.classList.contains("ui-dark")}}))}catch(e){}
  if(!opt.quiet)note("화면 모드: "+uiLabel(u));
  return u;
}
function openModeMenu(anchor){
  const old=d.querySelector(".sc-mode-menu");if(old){old.remove();anchor.setAttribute("aria-expanded","false");return}
  const menu=d.createElement("div");menu.className="sc-mode-menu";menu.setAttribute("role","menu");menu.setAttribute("aria-label","화면 모드 고르기");
  const u=uiPref();
  menu.innerHTML="<p>화면 모드</p>"+UI_MODES.map(([v,n])=>'<button type="button" role="menuitemradio" data-mode="'+v+'" aria-pressed="'+(u===v)+'">'+UI_ICON[v]+n+(u===v?"<em>✓</em>":"")+"</button>").join("");
  d.body.appendChild(menu);
  const r=anchor.getBoundingClientRect(),mw=menu.offsetWidth;
  menu.style.top=(r.bottom+8)+"px";
  menu.style.left=Math.min(Math.max(10,r.right-mw),innerWidth-mw-10)+"px";
  anchor.setAttribute("aria-expanded","true");
  const close=()=>{menu.remove();anchor.setAttribute("aria-expanded","false");d.removeEventListener("click",out,true);d.removeEventListener("keydown",kd,true)};
  const out=e=>{if(!menu.contains(e.target)&&e.target!==anchor&&!anchor.contains(e.target))close()};
  const kd=e=>{if(e.key==="Escape")close()};
  menu.addEventListener("click",e=>{const b=e.target.closest("[data-mode]");if(!b)return;setUiMode(b.dataset.mode);close()});
  setTimeout(()=>{d.addEventListener("click",out,true);d.addEventListener("keydown",kd,true)},0);
  const cur=menu.querySelector('[aria-pressed="true"]');if(cur)cur.focus({preventScroll:true});
}
function mountMode(){
  const tb=d.querySelector("#themeBtn");
  if(tb){tb.classList.add("sc-mode-btn");tb.setAttribute("aria-haspopup","menu");tb.setAttribute("aria-expanded","false")}
  const ub=d.querySelector("#uiBtn");if(ub)ub.classList.add("sc-mode-btn");
  syncUi();
}
d.addEventListener("click",e=>{
  const tb=e.target.closest&&e.target.closest("#themeBtn");
  if(tb){e.preventDefault();e.stopPropagation();openModeMenu(tb);return}
  if(e.target.closest&&e.target.closest("[data-ui]"))setTimeout(syncUi,0);
},true);
addEventListener("storage",e=>{if(e.key==="scrap-ui"||e.key==="excerpt-ui")setTimeout(syncUi,0)});
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>setTimeout(syncUi,0))}catch(e){}
const SCRAP_UI={modes:UI_MODES,pref:uiPref,set:setUiMode,sync:syncUi,isDark:()=>root.classList.contains("ui-dark")};

/* ---------- 저장 도장: 이미지를 저장하면 화면 구석에 '저장했어요' 도장이 찍혀요 ---------- */
const stampCss=`.sc-stamp{position:fixed;right:22px;bottom:calc(30px + env(safe-area-inset-bottom));z-index:95;pointer-events:none;width:138px;box-sizing:border-box;padding:12px 8px 10px;text-align:center;border-radius:10px;color:#4338CA;background:rgba(255,255,255,.96);box-shadow:inset 0 0 0 2.5px #4F46E5,inset 0 0 0 5px rgba(255,255,255,.96),inset 0 0 0 6px #4F46E5,0 10px 30px -14px rgba(23,32,51,.45);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;font-weight:700;font-size:17px;letter-spacing:.06em;line-height:1.35;opacity:0;transform:rotate(-7deg) scale(1.45);transition:transform 260ms cubic-bezier(.34,1.56,.64,1),opacity 120ms ease}
.sc-stamp small{display:block;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;font-weight:500;font-size:11.5px;letter-spacing:0}
.sc-stamp.on{opacity:1;transform:rotate(-7deg) scale(1)}
.sc-stamp.off{opacity:0;transform:rotate(-7deg) scale(.96);transition:transform 200ms ease,opacity 200ms ease}
html.ui-dark .sc-stamp{color:#C7CCFF;background:rgba(24,35,56,.96);box-shadow:inset 0 0 0 2.5px #7C83FF,inset 0 0 0 5px rgba(24,35,56,.96),inset 0 0 0 6px #7C83FF,0 10px 30px -14px rgba(0,0,0,.7)}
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


/* ---------- 공통 글꼴 키트 (발췌 글꼴 46종을 하위 사이트에도) ----------
   - 기본 본문/UI 글꼴은 Pretendard. 고른 글꼴은 scrap-font에 기억하고
     페이지별 본문·미리보기·결과물 영역에 적용해요. 발췌·첫 화면에는 버튼을 만들지 않아요. */
const FONT_GROUPS=[
  ['한글 · 본문 고딕',[['Pretendard','프리텐다드'],['Noto Sans KR','본고딕'],['SUIT','SUIT'],['Nanum Gothic','나눔고딕'],['Gothic A1','고딕 A1'],['IBM Plex Sans KR','IBM 플렉스 산스'],['Orbit','오르빗']]],
  ['한글 · 둥글고 부드러운',[['Gowun Dodum','고운돋움'],['Sunflower','해바라기'],['Jua','주아']]],
  ['한글 · 명조 · 바탕',[['Noto Serif KR','본명조'],['Nanum Myeongjo','나눔명조'],['Gowun Batang','고운바탕'],['Eulyoo1945','을유1945'],['Hahmlet','함렛'],['Song Myung','송명']]],
  ['한글 · 제목용',[['Black Han Sans','검은고딕'],['Do Hyeon','도현'],['Gasoek One','가석'],['Bagel Fat One','베이글'],['Diphylleia','산수국 (제목 명조)'],['Galmuri11','갈무리 (도트)']]],
  ['한글 · 손글씨',[['Nanum Pen Script','나눔손글씨 펜'],['Nanum Brush Script','나눔손글씨 붓'],['Gaegu','개구'],['Hi Melody','하이멜로디'],['Gamja Flower','감자꽃'],['East Sea Dokdo','동해독도']]],
  ['영문 · 세리프',[['Playfair Display','Playfair Display'],['Cormorant Garamond','Cormorant Garamond'],['EB Garamond','EB Garamond'],['Lora','Lora'],['DM Serif Display','DM Serif Display'],['Cinzel','Cinzel']]],
  ['영문 · 산세리프',[['Inter','Inter'],['Montserrat','Montserrat'],['Poppins','Poppins'],['Josefin Sans','Josefin Sans'],['Bebas Neue','Bebas Neue']]],
  ['영문 · 손글씨',[['Great Vibes','Great Vibes'],['Dancing Script','Dancing Script'],['Parisienne','Parisienne'],['Caveat','Caveat']]],
  ['영문 · 타자기 · 코드',[['Courier Prime','Courier Prime'],['Special Elite','Special Elite'],['Space Mono','Space Mono']]]];
const FONT_LIST=FONT_GROUPS.flatMap(([g,l])=>l.map(([v,n])=>({v,n,g})));
const FONT_CSS=[
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css",
  "https://cdn.jsdelivr.net/npm/galmuri@2.39.6/dist/galmuri.css",
  "https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/static/woff2/SUIT.css",
  "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@400;700&family=Gowun+Dodum&family=Nanum+Myeongjo:wght@400;700&family=Gowun+Batang:wght@400;700&family=Nanum+Pen+Script&family=Nanum+Gothic:wght@400;700&family=IBM+Plex+Sans+KR:wght@400;600&family=Gothic+A1:wght@400;700&family=Hahmlet:wght@400;700&display=swap",
  "https://fonts.googleapis.com/css2?family=Orbit&family=Jua&family=Sunflower:wght@300;500;700&family=Song+Myung&family=Black+Han+Sans&family=Do+Hyeon&family=Gasoek+One&family=Bagel+Fat+One&family=Diphylleia&family=Nanum+Brush+Script&family=Gaegu:wght@400;700&family=Hi+Melody&family=Gamja+Flower&family=East+Sea+Dokdo&display=swap",
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Cormorant+Garamond:wght@400;600&family=Lora:wght@400;700&family=DM+Serif+Display&family=Cinzel:wght@400;700&family=EB+Garamond:wght@400;600&family=Montserrat:wght@400;700&family=Poppins:wght@400;600&family=Inter:wght@400;700&family=Josefin+Sans:wght@400;700&family=Bebas+Neue&family=Great+Vibes&family=Dancing+Script:wght@400;700&family=Caveat:wght@400;700&family=Parisienne&family=Courier+Prime:wght@400;700&family=Space+Mono:wght@400;700&family=Special+Elite&display=swap"];
const EULYOO_CSS="@font-face{font-family:'Eulyoo1945';font-weight:400;font-style:normal;src:url('https://fastly.jsdelivr.net/gh/projectnoonnu/noonfonts_2102-01@1.0/Eulyoo1945-Regular.woff') format('woff'),url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2102-01@1.0/Eulyoo1945-Regular.woff') format('woff')}"
  +"@font-face{font-family:'Eulyoo1945';font-weight:700;font-style:normal;src:url('https://fastly.jsdelivr.net/gh/projectnoonnu/noonfonts_2102-01@1.0/Eulyoo1945-SemiBold.woff') format('woff'),url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2102-01@1.0/Eulyoo1945-SemiBold.woff') format('woff')}";
const FONT_PAGE=(location.pathname.match(/\/(archive|log|persona|profile|html|widget)\//)||[])[1]||"";
const fontKnown=v=>FONT_LIST.some(f=>f.v===v);
const fontLabel=v=>{const f=FONT_LIST.find(x=>x.v===v);return f?f.n:(v||"프리텐다드")};
function fontStack(v){v=fontKnown(v)?v:"Pretendard";const f=FONT_LIST.find(x=>x.v===v);
  const fb=/명조|세리프|타자기/.test(f.g)?"'Noto Serif KR',serif":"'Noto Sans KR',system-ui,sans-serif";
  return "'"+v+"',"+fb}
let fontSel=ls.get("scrap-font",null);if(!fontKnown(fontSel))fontSel=null;
const fontCurrent=()=>fontSel||"Pretendard";
let fontCssOn=false;
function ensureFonts(all){
  const head=d.head||root;
  const add=href=>{if(d.querySelector('link[data-sc-font="'+href+'"]')||d.querySelector('link[href="'+href+'"]'))return;
    const l=d.createElement("link");l.rel="stylesheet";l.href=href;l.dataset.scFont=href;head.appendChild(l)};
  add(FONT_CSS[0]); /* Pretendard는 기본 글꼴이라 항상 */
  if(all||fontSel){FONT_CSS.forEach(add);
    if(!d.getElementById("sc-eulyoo")){const s=d.createElement("style");s.id="sc-eulyoo";s.textContent=EULYOO_CSS;head.appendChild(s)}
    fontCssOn=true}
  if(d.fonts&&d.fonts.load){try{d.fonts.load("400 16px '"+fontCurrent()+"'");d.fonts.load("700 16px '"+fontCurrent()+"'")}catch(e){}}
}
function fontHeadHtml(v,apply){
  v=v===undefined?fontSel:v;if(!fontKnown(v))return "";
  const links=FONT_CSS.map(h=>'<link href="'+h+'" rel="stylesheet">').join("");
  const body=apply===false?"":"<style>body{font-family:"+fontStack(v)+"}</style>";
  return links+"<style>"+EULYOO_CSS+"</style>"+body;
}
/* 페이지별 적용 대상: 고른 글꼴이 본문·미리보기·결과물에 닿는 곳 */
const FONT_TARGETS={
  archive:[".grid .sc","#bigL .sc",".ak-tv>div"],
  log:["#rbody"],
  persona:["#banner","#charsView","#notesView","#designsView","#stylesView"],
  profile:["#sheet"],
  html:[".pv .empty"],
  widget:["#chat .bub"]};
const FONT_FORCE={archive:1}; /* 템플릿 안 인라인 글꼴까지 덮어야 보이는 곳 */
let fontStyleEl=null;
function applyFont(){
  root.style.setProperty("--sc-font","'"+fontCurrent()+"'");
  root.style.setProperty("--sc-font-stack",fontStack(fontCurrent()));
  root.classList.toggle("sc-font-on",!!fontSel);
  if(!fontStyleEl){fontStyleEl=d.createElement("style");fontStyleEl.id="sc-font-apply";(d.head||root).appendChild(fontStyleEl)}
  const targets=FONT_TARGETS[FONT_PAGE]||[];
  let css="";
  if(FONT_PAGE)css+="html.sc-font-ui body{font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif}"
    +"html.sc-font-ui{--f-body:'Pretendard','Noto Sans KR',system-ui,sans-serif;--f-mono:'Pretendard','Noto Sans KR',system-ui,sans-serif}";
  if(fontSel&&targets.length){
    const stack=fontStack(fontSel);
    css+=targets.map(t=>t+"{font-family:"+stack+(FONT_FORCE[FONT_PAGE]?"!important":"")+"}").join("");
    if(FONT_FORCE[FONT_PAGE])css+=targets.map(t=>t+" *{font-family:"+stack+"!important}").join("");
  }
  fontStyleEl.textContent=css;
  d.querySelectorAll(".sc-font .sc-font-name").forEach(el=>{el.textContent=fontLabel(fontCurrent())});
  d.querySelectorAll(".sc-font").forEach(b=>{b.title="글꼴: "+fontLabel(fontCurrent())+" · 눌러서 바꾸기"});
}
function setFont(v,opt){
  opt=opt||{};
  if(v==null){fontSel=null;try{localStorage.removeItem("scrap-font")}catch(e){}}
  else if(fontKnown(v)){fontSel=v;ls.set("scrap-font",v)}
  else return fontCurrent();
  ensureFonts(!!fontSel);applyFont();
  try{dispatchEvent(new CustomEvent("scrap-font",{detail:{font:fontCurrent(),selected:fontSel,from:opt.from||"common"}}))}catch(e){}
  if(!opt.quiet)note(fontSel?"‘"+fontLabel(fontSel)+"’ 글꼴로 바꿨어요":"기본 글꼴(프리텐다드)로 되돌렸어요");
  return fontCurrent();
}
addEventListener("storage",e=>{if(e.key==="scrap-font"){const v=ls.get("scrap-font",null);fontSel=fontKnown(v)?v:null;ensureFonts(!!fontSel);applyFont();
  try{dispatchEvent(new CustomEvent("scrap-font",{detail:{font:fontCurrent(),selected:fontSel,from:"storage"}}))}catch(_){}}});
const fontCss=`
.sc-font{height:36px;padding:0 10px;border-radius:10px;border:1px solid var(--line2,#e2e2e5);background:var(--card,#fff);color:var(--ink,#18181b);font-size:13px;line-height:1;display:inline-flex;align-items:center;gap:6px;cursor:pointer;flex:none;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif}
.sc-font b{font-size:14px;font-weight:700}
.sc-font .sc-font-name{color:var(--sub,#71717a);font-size:12px;max-width:92px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:760px){.sc-font .sc-font-name{display:none}.sc-font{padding:0 8px}}
.sc-font-ov{position:fixed;inset:0;z-index:2147482500;background:rgba(20,18,16,.45);display:flex;align-items:flex-end;justify-content:center}
.sc-font-box{background:var(--card,#fff);color:var(--ink,#18181b);width:min(560px,100vw);max-height:86vh;display:flex;flex-direction:column;border-radius:20px 20px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.25);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif}
@media (min-width:640px){.sc-font-ov{align-items:center}.sc-font-box{border-radius:20px}}
.sc-font-head{display:flex;align-items:center;gap:8px;padding:16px 18px 10px}
.sc-font-head b{font-size:16px;flex:1}
.sc-font-head button{border:1px solid var(--line2,#e2e2e5);background:var(--card,#fff);color:var(--ink,#18181b);border-radius:9px;padding:6px 11px;font:inherit;font-size:12.5px;cursor:pointer}
.sc-font-head p{margin:0;padding:0 18px 10px;color:var(--sub,#71717a);font-size:12.5px;line-height:1.55}
.sc-font-box input[type=search]{margin:0 18px 8px;border:1px solid var(--line2,#e2e2e5);border-radius:10px;padding:9px 12px;font:inherit;font-size:14px;background:var(--card,#fff);color:var(--ink,#18181b)}
.sc-font-list{overflow:auto;padding:4px 18px 18px}
.sc-font-g{font-size:12px;color:var(--sub,#71717a);font-weight:700;margin:14px 0 6px}
.sc-font-i{display:flex;width:100%;text-align:left;align-items:baseline;gap:10px;border:1px solid var(--line2,#e2e2e5);background:var(--card,#fff);color:var(--ink,#18181b);border-radius:11px;padding:9px 12px;margin-bottom:6px;cursor:pointer}
.sc-font-i[aria-pressed=true]{border-color:var(--acc,#4F46E5);box-shadow:0 0 0 1px var(--acc,#4F46E5);background:var(--accs,#E7E8FF)}
.sc-font-i small{flex:none;width:104px;font-size:11.5px;color:var(--sub,#71717a);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-font-i span{flex:1;font-size:17px;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-font-i em{flex:none;font-style:normal;font-size:12px;color:var(--sub,#71717a)}
@media print{.sc-font{display:none!important}}`;
{const sf=d.createElement('style');sf.id='sc-font-css';sf.textContent=fontCss;(d.head||root).appendChild(sf)}
function openFontPicker(){
  ensureFonts(true);
  if(d.querySelector(".sc-font-ov"))return;
  const ov=d.createElement("div");ov.className="sc-font-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","글꼴 고르기");
  const sample="스크랩에서 고른 글꼴로 읽어 보세요 123";
  ov.innerHTML='<div class="sc-font-box"><div class="sc-font-head"><b>글꼴 고르기</b>'
    +'<button type="button" data-freset>기본으로</button><button type="button" data-fclose aria-label="닫기">✕</button></div>'
    +'<p>발췌와 같은 46종이에요. 고른 글꼴은 이 페이지의 본문·미리보기·결과물에 적용되고, 다른 하위 사이트에도 같이 기억돼요. 기본 글꼴은 프리텐다드예요.</p>'
    +'<input type="search" data-fsample value="'+sample+'" aria-label="미리보기 문장">'
    +'<div class="sc-font-list"></div></div>';
  const list=ov.querySelector(".sc-font-list"),inp=ov.querySelector("[data-fsample]");
  const draw=()=>{const t=inp.value||sample;
    list.innerHTML=FONT_GROUPS.map(([g,l])=>'<div class="sc-font-g">'+g+'</div>'+l.map(([v,n])=>
      '<button type="button" class="sc-font-i" data-f="'+v+'" aria-pressed="'+(fontCurrent()===v)+'" style="font-family:'+fontStack(v)+'"><small>'+n+'</small><span></span><em>'+(fontCurrent()===v?"✓":"")+'</em></button>').join("")).join("");
    list.querySelectorAll(".sc-font-i span").forEach(s=>{s.textContent=t})};
  draw();inp.addEventListener("input",draw);
  ov.addEventListener("click",e=>{
    if(e.target===ov||e.target.closest("[data-fclose]")){ov.remove();return}
    if(e.target.closest("[data-freset]")){setFont(null);ov.remove();return}
    const b=e.target.closest("[data-f]");if(!b)return;setFont(b.dataset.f);ov.remove()});
  ov.addEventListener("keydown",e=>{if(e.key==="Escape")ov.remove()});
  d.body.appendChild(ov);inp.focus({preventScroll:true});inp.select();
}
function mountFont(){
  if(!FONT_PAGE||d.querySelector(".sc-font"))return;
  const bar=d.querySelector(".appbar .top-in")||d.querySelector(".appbar");if(!bar)return;
  const b=d.createElement("button");b.type="button";b.className="sc-font";b.setAttribute("aria-label","글꼴 고르기");
  b.innerHTML='<b>Aa</b><span class="sc-font-name"></span>';b.onclick=openFontPicker;
  const hide=bar.querySelector(".sc-hide");
  const th=bar.querySelector("#themeBtn,#layBtn");
  if(hide&&hide.parentNode===bar)bar.insertBefore(b,hide);
  else if(th&&th.parentNode===bar)bar.insertBefore(b,th);
  else bar.appendChild(b);
  applyFont();
}
if(FONT_PAGE){root.classList.add("sc-font-ui");ensureFonts(!!fontSel);applyFont()}
const SCRAP_FONT={groups:FONT_GROUPS,list:FONT_LIST,current:fontCurrent,selected:()=>fontSel,label:fontLabel,stack:fontStack,ensure:ensureFonts,headHtml:fontHeadHtml,set:setFont,reset:()=>setFont(null),open:openFontPicker,page:FONT_PAGE};


function navToActive(){d.querySelectorAll(".svc").forEach(n=>{const a=n.querySelector("a.on,a[aria-current='page']");if(a&&n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,a.offsetLeft-n.offsetLeft-(n.clientWidth-a.offsetWidth)/2)})}
/* PC에서 왼쪽 설정 칸(.work 첫 칸) 너비를 끌어서 조절해요 · 페이지마다 따로 기억 */
function mountSplit(){const wk=d.querySelector(".work");if(!wk||wk.dataset.split)return;wk.dataset.split="1";
  const key="scrap-split:"+location.pathname.replace(/\/index\.html$/,"/"),first=()=>[...wk.children].find(x=>x.offsetWidth>0&&!x.classList.contains("sc-rz"));
  const st=d.createElement("style");st.textContent="html:not(.L-mo) .work.sc-split{grid-template-columns:var(--scW) minmax(0,1fr)!important}html:not(.L-mo) .work[data-split]{position:relative}.sc-rz{display:none}html:not(.L-mo) .work>.sc-rz{display:block;position:absolute;top:0;bottom:0;width:14px;margin-left:-7px;cursor:col-resize;z-index:40;touch-action:none}.sc-rz::after{content:'';position:absolute;left:6px;top:0;bottom:0;width:2px;border-radius:2px;background:transparent;transition:background .15s}.sc-rz:hover::after,.sc-rz.on::after{background:var(--acc,#18181b);opacity:.35}body.sc-rzing{cursor:col-resize;user-select:none}";(d.head||root).appendChild(st);
  const h=d.createElement("div");h.className="sc-rz";h.setAttribute("role","separator");h.setAttribute("aria-orientation","vertical");h.title="끌어서 설정 칸 너비 조절 · 두 번 누르면 원래대로";wk.appendChild(h);
  const gap=()=>parseFloat(getComputedStyle(wk).columnGap)||0;
  const place=()=>{const f=first();if(!f)return;h.style.left=(f.offsetLeft+f.offsetWidth+gap()/2)+"px"};
  const lim=v=>Math.max(240,Math.min(v,wk.clientWidth-360));
  const set=v=>{wk.style.setProperty("--scW",lim(v)+"px");wk.classList.add("sc-split");place()};
  try{const v=+localStorage.getItem(key);if(v)set(v)}catch(e){}
  let g=null;h.addEventListener("pointerdown",e=>{const f=first();if(!f)return;e.preventDefault();g={x:e.clientX,w:f.offsetWidth};h.classList.add("on");d.body.classList.add("sc-rzing");try{h.setPointerCapture(e.pointerId)}catch(_){}});
  h.addEventListener("pointermove",e=>{if(!g)return;set(g.w+e.clientX-g.x);window.dispatchEvent(new Event("resize"))});
  const up=()=>{if(!g)return;g=null;h.classList.remove("on");d.body.classList.remove("sc-rzing");try{localStorage.setItem(key,String(parseInt(getComputedStyle(wk).getPropertyValue("--scW"))||""))}catch(e){}window.dispatchEvent(new Event("resize"))};
  h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up);
  h.addEventListener("dblclick",()=>{wk.classList.remove("sc-split");wk.style.removeProperty("--scW");try{localStorage.removeItem(key)}catch(e){}requestAnimationFrame(place);window.dispatchEvent(new Event("resize"))});
  addEventListener("resize",()=>requestAnimationFrame(place));try{new ResizeObserver(place).observe(wk)}catch(e){}place();setTimeout(place,400)}
function boot(){mountHide();mountFont();mountMode();sw();try{navToActive();setTimeout(navToActive,300)}catch(e){}try{mountSplit()}catch(e){}}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
/* 선 아이콘 공통 모양 */
{const st4=d.createElement("style");st4.textContent=".sic{display:inline-block;flex:none;vertical-align:-.2em;width:1.15em;height:1.15em}";(d.head||root).appendChild(st4)}
window.SCRAP_COMMON={coach,coachLater,coachReset,setHide,isHidden:()=>hid,note,mountHide,BASE,stamp,font:SCRAP_FONT,fonts:SCRAP_FONT,ui:SCRAP_UI};
})();
