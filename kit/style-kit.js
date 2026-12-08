/* 스크랩 공용 스타일 도구: 디자인 스타일 · 팔레트 · 미리보기 보드 · 색 바꾸기
   HTML 미리보기 · 위젯 만들기 · 프롬 서랍이 같이 써요. 캐릭터별 스타일은 프롬 서랍이 저장하고 이 기기에 "scrap-style-cfg"로 복사해 둬요. */
(function(){
"use strict";
const SLOT=[["bg","배경","화면 바탕"],["card","카드","카드·종이 면"],["ink","글자","제목·본문"],["sub","보조 글자","설명·부가 정보"],["p1","포인트 1","버튼·핵심 강조"],["p2","포인트 2","태그·보조 강조"],["p3","포인트 3","배경 장식"]];
const PALS=[
 {id:"mono",n:"모노 잉크",c:["#f5f5f4","#ffffff","#18181b","#71717a","#18181b","#52525b","#d4d4d8"]},
 {id:"sakura",n:"벚꽃",c:["#fdf2f8","#ffffff","#4a2b3a","#9d7486","#ec4899","#f9a8d4","#fce7f3"]},
 {id:"lav",n:"라벤더 드림",c:["#f5f3ff","#ffffff","#2e2a4f","#7c76a8","#7c3aed","#f0abfc","#a5f3fc"]},
 {id:"ocean",n:"오션",c:["#eef6fb","#ffffff","#0f2a3d","#5b7a8f","#0ea5e9","#1e3a8a","#fdba74"]},
 {id:"forest",n:"숲과 올리브",c:["#eef1e6","#f8f9f2","#1f2a1b","#6b7560","#4d7c0f","#a3a332","#d9e4c3"]},
 {id:"coffee",n:"커피",c:["#efe6dc","#fbf7f2","#3b2a20","#8a7262","#8b5a3c","#c08457","#d6c2a8"]},
 {id:"wine",n:"와인과 골드",c:["#1d1015","#2b1820","#f1e3d3","#b89a8a","#c9a24d","#a12a42","#e8c9a0"]},
 {id:"neon",n:"미드나잇 네온",c:["#0b0b1a","#15152b","#e7e7ff","#8b8bb8","#22d3ee","#f472b6","#facc15"]},
 {id:"peach",n:"복숭아 크림",c:["#fff4ec","#ffffff","#4a2c22","#a07a6a","#fb923c","#f9a8d4","#fde3cf"]},
 {id:"mint",n:"민트 소다",c:["#ecfdf7","#ffffff","#123b34","#5f8f85","#10b981","#22d3ee","#bbf7e0"]},
 {id:"lemon",n:"레몬 타르트",c:["#fffbea","#ffffff","#3a3212","#8a7d4a","#eab308","#84cc16","#fef08a"]},
 {id:"strawberry",n:"딸기 우유",c:["#fff1f3","#ffffff","#4c1d2a","#a3687a","#f43f5e","#fda4af","#ffe4e6"]},
 {id:"sky",n:"하늘 구름",c:["#f0f7ff","#ffffff","#1e2f4a","#6b7f99","#60a5fa","#c4b5fd","#dbeafe"]},
 {id:"dusk",n:"노을 바다",c:["#1b1f3b","#262b52","#fdeee6","#a9a3c4","#fb7185","#fbbf24","#6366f1"]},
 {id:"blackred",n:"블랙 앤 레드",c:["#0a0a0a","#171717","#fafafa","#a3a3a3","#dc2626","#f5f5f5","#404040"]},
 {id:"sepia",n:"빈티지 세피아",c:["#ece0c8","#f7efdf","#3b2f22","#86735c","#a0522d","#6b8e23","#d9c7a3"]},
 {id:"hanji",n:"한지와 먹",c:["#f3efe6","#fbf8f1","#1f1f1f","#7a7468","#b91c1c","#2f4f4f","#e6dfcf"]},
 {id:"celadon",n:"청자",c:["#eaf2ee","#f8fbf9","#1e3a34","#6f8c84","#5f9e8f","#b08d57","#cfe3dc"]},
 {id:"galaxy",n:"달빛 은하",c:["#0f1028","#1a1c3d","#eef0ff","#9aa0d0","#a5b4fc","#f0abfc","#fde68a"]},
 {id:"nightbloom",n:"밤벚꽃",c:["#1a0f1f","#2a1730","#fbe7f0","#b892a8","#f472b6","#c084fc","#7dd3fc"]},
 {id:"oldmoney",n:"올드 머니",c:["#f4efe3","#fffaf0","#14213d","#6b7280","#1f3a5f","#b08d57","#e5dcc5"]},
 {id:"candy",n:"캔디 팝",c:["#fff7fb","#ffffff","#2b1b3d","#7e6a94","#ff4fa3","#3ecbff","#ffe14d"]},
 {id:"autumn",n:"가을 단풍",c:["#f7ede2","#fffaf4","#3d1f14","#8d6e63","#d9480f","#b45309","#f6c99f"]}];
const h=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const STY=[
 {id:"swiss",n:"스위스",en:"Swiss Style",d:"격자와 큰 글자만. 장식 없이 깔끔",o:["#fafafa","#ffffff","#111111","#6b6b6b","#e11d48","#111111","#f4f4f4"],
  rule:p=>`스위스 스타일. 배경 ${p.bg}, 장식·그림자 없음. 제목은 아주 크고 굵게, 왼쪽 정렬 격자. 왼쪽에 ${p.p1} 세로 막대 하나. 정보는 굵은 작은 글자로 한 줄 나열. 버튼은 직각 사각형(${p.card} 바탕, ${p.ink} 1px 테두리).`,
  r:(p,v)=>`<div style="height:100%;background:${p.bg};display:flex;gap:16px;padding:26px 22px"><div style="width:30px;flex:none;background:${p.p1}"></div><div style="flex:1;min-width:0;color:${p.ink}"><div style="font-size:38px;font-weight:700;line-height:1.05;word-break:keep-all">${h(v.name)}</div><div style="height:2px;background:${p.ink};margin:10px 0"></div><div style="font-size:12px;font-weight:700">${h(v.role)}</div><div style="margin:10px 0;font-size:14px">${h(v.line)}</div><span style="background:${p.card};border:1px solid ${p.ink};padding:5px 10px;font-size:12px;font-weight:700">대화 시작</span></div></div>`},
 {id:"glass",n:"글래스모피즘",en:"Glassmorphism",d:"반투명 유리 카드 + 화사한 배경",o:["#312e81","#ffffff","#ffffff","#e0e7ff","#f472b6","#38bdf8","#a78bfa"],
  rule:p=>`글래스모피즘. 배경 ${p.bg} 위에 ${p.p1}, ${p.p2}, ${p.p3} 원형 radial-gradient 블롭 3개. 카드는 rgba(255,255,255,.14) + backdrop-filter: blur(16px), 1px 반투명 흰 테두리, radius 20px. 글자는 ${p.ink}. 버튼은 반투명 알약형.`,
  r:(p,v)=>`<div style="height:100%;background:radial-gradient(circle at 15% 20%,${p.p1} 0,transparent 45%),radial-gradient(circle at 85% 30%,${p.p2} 0,transparent 40%),radial-gradient(circle at 60% 90%,${p.p3} 0,transparent 45%),${p.bg};display:grid;place-items:center"><div style="width:78%;background:rgba(255,255,255,.14);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.38);border-radius:20px;padding:16px;color:${p.ink}"><div style="display:flex;gap:10px;align-items:center"><span style="width:40px;height:40px;flex:none;border-radius:50%;background:${p.p1};display:grid;place-items:center;font-size:12px;font-weight:700">${h(v.short)}</span><div><b style="font-size:16px">${h(v.name)}</b><div style="font-size:11px;opacity:.8">${h(v.role)}</div></div></div><div style="margin:10px 0;font-size:13px">“${h(v.line)}”</div><div style="border:1px solid rgba(255,255,255,.45);border-radius:999px;text-align:center;padding:6px;font-size:12px;font-weight:700">대화 시작</div></div></div>`},
 {id:"neu",n:"뉴모피즘",en:"Neumorphism",d:"같은 색에서 그림자로 튀어나온 느낌",o:["#e4e9f0","#e4e9f0","#334155","#64748b","#4f6bed","#94a3b8","#ffffff"],
  rule:p=>`뉴모피즘. 배경과 카드 모두 ${p.bg}. 볼록한 요소는 box-shadow: 9px 9px 18px 어두운 색, -9px -9px 18px 밝은 색. 오목한 요소는 inset. radius 24px, 테두리 없음. 글자 ${p.ink}, 포인트 색 ${p.p1}는 버튼 글자에만.`,
  r:(p,v)=>`<div style="height:100%;background:${p.bg};display:grid;place-items:center"><div style="width:72%;background:${p.bg};border-radius:24px;padding:18px;text-align:center;box-shadow:9px 9px 18px rgba(0,0,0,.18),-9px -9px 18px rgba(255,255,255,.55);color:${p.ink}"><div style="width:46px;height:46px;border-radius:50%;margin:0 auto 8px;box-shadow:inset 4px 4px 8px rgba(0,0,0,.15),inset -4px -4px 8px rgba(255,255,255,.6);display:grid;place-items:center;font-size:12px;color:${p.sub}">${h(v.short)}</div><b style="font-size:17px">${h(v.name)}</b><div style="font-size:12px;color:${p.sub};margin:6px 0 10px">${h(v.line)}</div><span style="display:inline-block;padding:6px 14px;border-radius:12px;box-shadow:4px 4px 8px rgba(0,0,0,.15),-4px -4px 8px rgba(255,255,255,.6);color:${p.p1};font-size:12px;font-weight:700">대화 시작</span></div></div>`},
 {id:"brutal",n:"네오 브루탈리즘",en:"Neo-Brutalism",d:"굵은 테두리 + 딱딱한 그림자, 원색",o:["#fde68a","#ffffff","#111111","#444444","#facc15","#ef4444","#60a5fa"],
  rule:p=>`네오 브루탈리즘. 배경 ${p.bg}. 모든 박스는 3px 검정 테두리 + 번지지 않는 그림자(6px 6px 0 #111). radius 0~4px. 아이콘 칸은 ${p.p1}, 태그는 ${p.p2} 바탕, 버튼은 ${p.p3} 바탕에 검정 글자. 글꼴은 굵고 각진 것.`,
  r:(p,v)=>`<div style="height:100%;background:${p.bg};display:grid;place-items:center"><div style="width:80%;background:${p.card};border:3px solid #111;box-shadow:6px 6px 0 #111;padding:12px;color:${p.ink}"><div style="display:flex;gap:8px;align-items:center"><span style="width:38px;height:38px;flex:none;background:${p.p1};color:#111;border:3px solid #111;display:grid;place-items:center;font-weight:900">${h(v.first)}</span><div><div style="font-size:22px;font-weight:900;line-height:1">${h(v.name)}</div><span style="background:${p.p2};color:#fff;border:2px solid #111;font-size:11px;font-weight:800;padding:0 5px">${h(v.role)}</span></div></div><div style="border:3px solid #111;margin:8px 0;padding:6px;font-weight:800;font-size:13px">${h(v.line)}</div><div style="background:${p.p3};color:#111;border:3px solid #111;text-align:center;font-weight:900;padding:5px">대화 시작!</div></div></div>`},
 {id:"paper",n:"다이어리",en:"Paper Diary",d:"줄 노트, 마스킹테이프, 손글씨",o:["#f6f1e7","#fffdf7","#3f3a33","#8c8172","#f9a8d4","#93c5fd","#fde68a"],
  rule:p=>`다이어리 스타일. 배경 ${p.bg}, 카드는 ${p.card} 줄 노트(가로줄 repeating-linear-gradient). 위에 ${p.p1}, ${p.p2} 반투명 마스킹테이프 2개를 살짝 기울여 붙이기. 글꼴은 손글씨(Google Fonts Gaegu 등), 글자 ${p.ink}. 강조는 ${p.p3} 형광펜 밑줄.`,
  r:(p,v)=>`<div style="height:100%;background:${p.bg};display:grid;place-items:center"><div style="position:relative;width:76%;background:${p.card} repeating-linear-gradient(transparent 0 23px,rgba(0,0,0,.07) 23px 24px);padding:22px 16px 14px;color:${p.ink};box-shadow:0 4px 12px rgba(0,0,0,.08);transform:rotate(-1deg)"><span style="position:absolute;top:-8px;left:18px;width:62px;height:18px;background:${p.p1};opacity:.75;transform:rotate(-6deg)"></span><span style="position:absolute;top:-6px;right:20px;width:52px;height:18px;background:${p.p2};opacity:.75;transform:rotate(5deg)"></span><div style="font-size:20px;font-weight:700">${h(v.name)} <small style="font-size:12px;color:${p.sub}">${h(v.role)}</small></div><div style="font-size:14px;margin:6px 0"><span style="background:linear-gradient(transparent 55%,${p.p3} 55%)">${h(v.line)}</span></div><div style="font-size:12px;color:${p.sub}">— 오늘의 기록</div></div></div>`},
 {id:"game",n:"게임 UI",en:"Game HUD",d:"체력바와 픽셀 테두리, 상태창에 딱",o:["#0f172a","#1e293b","#e2e8f0","#94a3b8","#22c55e","#f43f5e","#facc15"],
  rule:p=>`게임 HUD 스타일. 배경 ${p.bg}, 패널은 ${p.card} + 2px 픽셀 테두리(각진 모서리). 이름 위 LV 뱃지는 ${p.p3}. 수치는 게이지 막대로(${p.p1}, ${p.p2}). 글꼴은 픽셀풍 또는 고정폭, 글자 ${p.ink}.`,
  r:(p,v)=>`<div style="height:100%;background:${p.bg};display:grid;place-items:center;font-family:ui-monospace,monospace"><div style="width:80%;background:${p.card};border:2px solid ${p.ink};box-shadow:4px 0 0 -2px ${p.ink},-4px 0 0 -2px ${p.ink};padding:12px;color:${p.ink}"><span style="background:${p.p3};color:#111;font-size:10px;font-weight:800;padding:1px 5px">LV.29</span><div style="font-size:18px;font-weight:800;margin:4px 0 8px">${h(v.name)} <small style="color:${p.sub};font-size:11px">${h(v.role)}</small></div><div style="font-size:10px">호감 ♥</div><div style="height:9px;border:1px solid ${p.ink};margin-bottom:5px"><div style="width:72%;height:100%;background:${p.p1}"></div></div><div style="font-size:10px">경계 ⚠</div><div style="height:9px;border:1px solid ${p.ink}"><div style="width:35%;height:100%;background:${p.p2}"></div></div><div style="margin-top:8px;font-size:11px">▶ "${h(v.line)}"</div></div></div>`},
 {id:"mag",n:"잡지 표지",en:"Editorial",d:"큰 세리프 제목과 넓은 여백",o:["#f5efe6","#f5efe6","#1c1917","#78716c","#9f1239","#1c1917","#e7e0d5"],
  rule:p=>`잡지 표지 스타일. 배경 ${p.bg}. 상단에 작은 대문자 발행 정보와 얇은 ${p.ink} 선. 제목은 세리프(Nanum Myeongjo 등) 아주 크게, 글자 ${p.ink}. 포인트 ${p.p1}는 이슈 번호와 인용 부호에만. 여백을 넓게.`,
  r:(p,v)=>`<div style="height:100%;background:${p.bg};padding:18px 20px;color:${p.ink};font-family:'Nanum Myeongjo',Georgia,serif"><div style="display:flex;justify-content:space-between;font-size:10px;letter-spacing:.2em;border-bottom:1px solid ${p.ink};padding-bottom:5px"><span>SPECIAL ISSUE</span><span style="color:${p.p1}">No.29</span></div><div style="font-size:44px;font-weight:700;line-height:1.1;margin-top:14px;word-break:keep-all">${h(v.name)}</div><div style="font-size:12px;color:${p.sub};margin-top:4px">${h(v.role)}</div><div style="font-size:16px;margin-top:12px;font-style:italic"><span style="color:${p.p1};font-size:24px">“</span>${h(v.line)}</div></div>`},
 {id:"line",n:"미니멀 라인",en:"Minimal Line",d:"얇은 선과 작은 글자만",o:["#ffffff","#ffffff","#27272a","#a1a1aa","#27272a","#a1a1aa","#f4f4f5"],
  rule:p=>`미니멀 라인. 배경 ${p.bg}, 1px ${p.sub} 선으로만 구획. 그림자·채운 박스 없음. 라벨은 11px 대문자 ${p.sub}, 값은 14px ${p.ink}. 포인트 ${p.p1}는 작은 점 하나 정도로만.`,
  r:(p,v)=>`<div style="height:100%;background:${p.bg};display:grid;place-items:center;color:${p.ink}"><div style="width:78%;border:1px solid ${p.sub};padding:14px 16px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:18px">${h(v.name)}</b><span style="font-size:10px;color:${p.sub};letter-spacing:.15em">PROFILE</span></div><div style="border-top:1px solid ${p.sub};margin:8px 0"></div><div style="display:flex;justify-content:space-between;font-size:12px;padding:3px 0"><span style="font-size:10px;color:${p.sub};letter-spacing:.12em">ROLE</span><span>${h(v.role)}</span></div><div style="display:flex;justify-content:space-between;gap:10px;font-size:12px;padding:3px 0"><span style="font-size:10px;color:${p.sub};letter-spacing:.12em">NOW</span><span style="text-align:right">“${h(v.line)}”</span></div><div style="margin-top:8px;font-size:11px"><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${p.p1};margin-right:6px"></span>온라인</div></div></div>`}];

/* ---- 캐릭터별 설정(프롬 서랍이 저장) ---- */
const CFG_KEY="scrap-style-cfg";
function cfg(){try{const c=JSON.parse(localStorage.getItem(CFG_KEY)||"null");return c&&typeof c==="object"?c:{chars:[],custom:[]}}catch(e){return {chars:[],custom:[]}}}
function setCfg(c){try{localStorage.setItem(CFG_KEY,JSON.stringify(c))}catch(e){}}
function allPals(){const c=cfg();return PALS.concat((c.custom||[]).filter(x=>x&&Array.isArray(x.c)&&x.c.length===7).map(x=>({id:x.id,n:x.n||"내 팔레트",c:x.c,mine:true})))}
const palById=id=>allPals().find(p=>p.id===id)||null;
const styById=id=>STY.find(s=>s.id===id)||null;
function P(arr){return Object.fromEntries(SLOT.map(([k],i)=>[k,arr[i]]))}
function colorsFor(styId,palId){const pal=palById(palId);const st=styById(styId);return P(pal?pal.c:(st?st.o:STY[0].o))}
function palText(palId){const pal=palById(palId);if(!pal)return "";const p=P(pal.c);return `[팔레트 · ${pal.n}] `+SLOT.map(([k,n])=>`${n} ${p[k]}`).join(", ")}
/* 요청문에 넣을 규칙 */
function promptLines(styId,palId){const st=styById(styId),pal=palById(palId);const out=[];
  if(st)out.push(`- 디자인 스타일: ${st.n}(${st.en}). ${st.rule(colorsFor(styId,palId))}`);
  if(pal)out.push(`- ${palText(palId)}. 이 7가지 색(과 흰색·검정의 투명도 변형) 말고 다른 색은 쓰지 마`);
  else if(st)out.push(`- 색은 위 스타일 규칙에 적힌 색을 그대로 써`);
  return out}
/* OOC에서 이름 · 역할 · 한 줄 뽑기 (미리보기용) */
function parseOOC(t,fallbackName){t=String(t||"");const g=re=>{const m=re.exec(t);return m?m[1].trim().replace(/^["“]|["”]$/g,""):""};
  let name=g(/(?:^|\n)\s*(?:이름|캐릭터|name)\s*[:：]\s*(.+)/i);
  const title=g(/(?:^|\n)\s*(?:제목|title)\s*[:：]\s*(.+)/i);
  const role=g(/(?:^|\n)\s*(?:역할|직업|나이|관계|role)\s*[:：]\s*(.+)/i)||g(/(?:^|\n)\s*(?:호감도|상태)\s*[:：]\s*(.+)/);
  let line=g(/(?:^|\n)\s*(?:한 ?줄|대사|한마디|속마음|line)\s*[:：]\s*(.+)/i);
  const first=(t.split("\n").map(x=>x.trim()).find(Boolean)||"");
  if(!name)name=fallbackName||(title?title.replace(/의.*$/,"").slice(0,8):"")||"캐릭터";
  if(!line)line=title||first.replace(/^[^:：]*[:：]\s*/,"").slice(0,30)||"…";
  name=name.slice(0,12);
  return {name,role:(role||"").slice(0,20)||" ",line:line.slice(0,40),short:name.length>2?name.slice(-2):name,first:name[0]||"·"}}
/* ---- 그리기 ---- */
function css(){if(document.getElementById("sk-css"))return;const s=document.createElement("style");s.id="sk-css";s.textContent=`
.sk-row{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:thin}
.sk-st{flex:none;width:122px;border:1.5px solid var(--line2,#e2e2e5);border-radius:12px;background:var(--card,#fff);padding:0;overflow:hidden;text-align:left;cursor:pointer;color:inherit}
.sk-st[aria-pressed="true"]{border-color:var(--ink,#18181b);box-shadow:0 0 0 1px var(--ink,#18181b)}
.sk-tv{height:80px;overflow:hidden;position:relative;background:#f4f4f5}
.sk-tv>div{position:absolute;left:0;top:0;width:340px;height:224px;transform:scale(.36);transform-origin:0 0;font-family:'Noto Sans KR',system-ui,sans-serif;line-height:1.5}
.sk-st span{display:block;font-size:11.5px;padding:5px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sk-none .sk-tv{display:grid;place-items:center;font-size:22px;color:var(--sub,#71717a)}
.sk-pal{flex:none;width:112px;border:1.5px solid var(--line2,#e2e2e5);border-radius:11px;background:var(--card,#fff);padding:7px;text-align:left;cursor:pointer;color:inherit}
.sk-pal[aria-pressed="true"]{border-color:var(--ink,#18181b);box-shadow:0 0 0 1px var(--ink,#18181b)}
.sk-bar{display:flex;height:14px;border-radius:999px;overflow:hidden;margin-bottom:5px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.sk-bar i{flex:1}
.sk-pal span{font-size:11.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sk-big{height:224px;border-radius:12px;overflow:hidden;border:1px solid var(--line,#ececee);position:relative}
.sk-big>div{position:absolute;inset:0;font-family:'Noto Sans KR',system-ui,sans-serif;line-height:1.5}
`;document.head.appendChild(s)}
function styleRow(v,palId,sel){css();return `<div class="sk-row" role="group" aria-label="디자인 스타일"><button type="button" class="sk-st sk-none" data-skst="" aria-pressed="${!sel}"><div class="sk-tv">🎲</div><span>AI에게 맡기기</span></button>${STY.map(s=>`<button type="button" class="sk-st" data-skst="${s.id}" aria-pressed="${sel===s.id}" title="${h(s.d)}"><div class="sk-tv"><div>${s.r(colorsFor(s.id,palId),v)}</div></div><span>${s.n}</span></button>`).join("")}</div>`}
function palRow(sel,extra){css();return `<div class="sk-row" role="group" aria-label="팔레트"><button type="button" class="sk-pal" data-skpal="" aria-pressed="${!sel}"><div class="sk-bar"><i style="background:linear-gradient(90deg,#ef4444,#f59e0b,#22c55e,#3b82f6,#8b5cf6)"></i></div><span>스타일 원래 색</span></button>${allPals().map(p=>`<button type="button" class="sk-pal" data-skpal="${h(p.id)}" aria-pressed="${sel===p.id}"><div class="sk-bar">${p.c.map(x=>`<i style="background:${x}"></i>`).join("")}</div><span>${p.mine?"★ ":""}${h(p.n)}</span></button>`).join("")}${extra||""}</div>`}
function charSelect(sel){const cs=cfg().chars||[];if(!cs.length)return "";return `<select class="sk-char" data-skchar aria-label="캐릭터"><option value="">캐릭터 고르기 (서랍에 저장한 디자인)</option>${cs.map(c=>`<option value="${h(c.key)}" ${sel===c.key?"selected":""}>${h(c.name)}${c.theme||c.sty||c.pal?` · ${h(c.theme&&window.SCRAP_ARCHIVE?window.SCRAP_ARCHIVE.themeObj(c.theme).n:(styById(c.sty)||{n:""}).n)} ${h((palById(c.pal)||{n:""}).n)}`:""}</option>`).join("")}</select>`}
function charByKey(k){return (cfg().chars||[]).find(c=>c.key===k)||null}
/* ---- 색 바꾸기 (E) ---- */
function hexNorm(x){x=x.toLowerCase();if(x.length===4)x="#"+x.slice(1).split("").map(c=>c+c).join("");return x}
function lum(x){const n=parseInt(x.slice(1),16);return (.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))}
function sat(x){const n=parseInt(x.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);return mx===0?0:(mx-mn)/mx}
function findColors(code){const map={};const re=/([a-z-]+)\s*:[^;"'{}<>]*?(#[0-9a-f]{6}\b|#[0-9a-f]{3}\b)/gi;let m;
  while((m=re.exec(code))){const c=hexNorm(m[2]);const prop=m[1].toLowerCase();const e=map[c]||(map[c]={c,n:0,bg:0,fg:0,bd:0});e.n++;if(/background/.test(prop))e.bg++;else if(prop==="color"||prop==="fill")e.fg++;else if(/border|outline|shadow/.test(prop))e.bd++}
  const bm=/(?:^|[}\s>,])(?:html|body)\s*\{[^}]*?background(?:-color)?\s*:[^;}]*?(#[0-9a-f]{6}\b|#[0-9a-f]{3}\b)/i.exec(code)||/<body[^>]*style=["'][^"']*background(?:-color)?\s*:[^;"']*?(#[0-9a-f]{6}\b|#[0-9a-f]{3}\b)/i.exec(code);
  if(bm){const c=hexNorm(bm[1]);(map[c]||(map[c]={c,n:1,bg:1,fg:0,bd:0})).body=1}
  (code.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi)||[]).forEach(x=>{const c=hexNorm(x);if(!map[c])map[c]={c,n:1,bg:0,fg:0,bd:0}});
  return Object.values(map).sort((a,b)=>b.n-a.n)}
function autoMap(cols){const out={};const used=new Set();
  const take=(c,k)=>{out[c.c]=k;used.add(k)};
  const body=cols.find(c=>c.body);if(body)take(body,"bg");
  const bgs=cols.filter(c=>!out[c.c]&&c.bg>=c.fg&&c.bg>0&&sat(c.c)<.35).sort((a,b)=>b.bg-a.bg);
  if(!body&&bgs[0])take(bgs.shift(),"bg");if(bgs[0])take(bgs[0],"card");
  const fgs=cols.filter(c=>!out[c.c]&&c.fg>0&&sat(c.c)<.3).sort((a,b)=>b.fg-a.fg);
  if(fgs[0])take(fgs[0],"ink");if(fgs[1])take(fgs[1],"sub");
  const accents=cols.filter(c=>!out[c.c]).sort((a,b)=>(sat(b.c)*b.n)-(sat(a.c)*a.n));
  const free=["p1","p2","p3"];accents.forEach(c=>{const k=free.find(x=>!used.has(x));if(k)take(c,k);else{const L=lum(c.c);out[c.c]=L>200?(used.has("card")?"bg":"card"):L<70?"ink":"sub"}});
  return out}
function recolor(code,mapping,palArr){const p=P(palArr);return code.replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi,x=>{const k=mapping[hexNorm(x)];return k&&p[k]?p[k]:x})}
function reveal(root){(root||document).querySelectorAll(".sk-row").forEach(r=>{const b=r.querySelector('[aria-pressed="true"]');if(b&&b.offsetLeft>r.clientWidth-60)r.scrollLeft=b.offsetLeft-r.clientWidth/2+b.offsetWidth/2})}
window.SCRAP_STYLE={reveal,SLOT,PALS,STY,cfg,setCfg,allPals,palById,styById,colorsFor,palText,promptLines,parseOOC,styleRow,palRow,charSelect,charByKey,findColors,autoMap,recolor,esc:h,CFG_KEY};
})();
