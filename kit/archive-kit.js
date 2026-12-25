/* 스크랩 디자인 아카이브 엔진: 테마 · 구조 · 용도 · 렌더 · scrap-data
   아카이브 · HTML 미리보기 · 위젯 만들기가 같이 써요. */
(function(){
"use strict";
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let C={name:'',en:'',tags:'',title:'',quote:'',story:'',pf:[],gx:{}},L=['PROFILE','STORY'];
/* 글꼴 */
const FONT={sans:"'Pretendard','Noto Sans KR',system-ui,sans-serif",serif:"'Nanum Myeongjo','Noto Serif KR',Georgia,'Times New Roman',serif",mono:"ui-monospace,'D2Coding',Menlo,monospace",hand:"'Gaegu','Nanum Pen Script','Noto Sans KR',cursive",round:"'Jua','Noto Sans KR',sans-serif"};
/* 테마: bg 바탕, cd 카드, ink 글자, sub 보조, ac 포인트, ac2 보조 포인트, ln 선, ban 배너, f 제목 글꼴, dk 어두움, dec 장식 문자, r 둥글기 */
const TH=[
 ['sugar','슈가 리본','뽀용·파스텔','center',{bg:'#fbe7ef',cd:'#fffafc',ink:'#5b3a4a',sub:'#b0899a',ac:'#e68aa8',ac2:'#f6c9d8',ln:'#f1d3de',ban:'linear-gradient(135deg,#f6c9d8,#fde4ec,#e9c4d4)',f:'serif',dec:'♡',r:18}],
 ['cloud','구름 솜사탕','뽀용·파스텔','cards',{bg:'#e8f1fd',cd:'#ffffff',ink:'#2f3e5c',sub:'#8a9bb8',ac:'#7aa2e3',ac2:'#d6e4fb',ln:'#dbe6f7',ban:'linear-gradient(135deg,#c9dcfa,#eef4ff,#d9d4f7)',f:'sans',dec:'◌',r:18}],
 ['milky','밀키 크림','뽀용·파스텔','letter',{bg:'#f7efe0',cd:'#fffaf1',ink:'#5a4630',sub:'#a8916f',ac:'#c9a46b',ac2:'#efe1c6',ln:'#eadcc3',ban:'linear-gradient(135deg,#ead7b5,#fbf3e4,#e3cfae)',f:'serif',dec:'❀',r:14}],
 ['peach','복숭아 소다','뽀용·파스텔','social',{bg:'#fdeee7',cd:'#fffaf7',ink:'#6a3b2c',sub:'#c08c7a',ac:'#f08a6c',ac2:'#fbd5c6',ln:'#f6ddd2',ban:'linear-gradient(135deg,#fbc8b6,#fde8de,#f9d7e0)',f:'round',dec:'✿',r:20}],
 ['amethyst','자수정 별빛','반짝이·보석','cards',{bg:'#1f1a3d',cd:'#2b2452',ink:'#ece8ff',sub:'#a99fd6',ac:'#b69cff',ac2:'#4b3f86',ln:'#3e3570',ban:'linear-gradient(135deg,#5b47b0,#8e6fe0,#3a2f78)',f:'sans',dec:'✦',r:12,dk:1}],
 ['pearl','진주 목걸이','반짝이·보석','center',{bg:'#f2f0f4',cd:'#ffffff',ink:'#3f3a4a',sub:'#9b95a8',ac:'#b8a7c9',ac2:'#ece6f3',ln:'#e4dfeb',ban:'linear-gradient(135deg,#f6f3fa,#e5dcef,#fbf9fd,#ddd3ea)',f:'serif',dec:'✧',r:22}],
 ['mono','모노 매거진','잡지·브랜딩','file',{bg:'#f3f3f1',cd:'#ffffff',ink:'#111111',sub:'#6b6b6b',ac:'#111111',ac2:'#e5e5e2',ln:'#d4d4d0',ban:'linear-gradient(135deg,#1a1a1a,#4a4a4a)',f:'serif',dec:'—',r:0}],
 ['redtype','에디토리얼 레드','잡지·브랜딩','center',{bg:'#f5efe6',cd:'#fbf8f3',ink:'#1c1917',sub:'#78716c',ac:'#c2410c',ac2:'#f1e4d6',ln:'#e2d6c6',ban:'linear-gradient(135deg,#c2410c,#9a3412)',f:'serif',dec:'№',r:4}],
 ['rose','장미 편지','로맨스·감성','letter',{bg:'#f6e6e8',cd:'#fffaf9',ink:'#5c2a35',sub:'#ad7a84',ac:'#b8324f',ac2:'#f3d2d8',ln:'#ecd3d7',ban:'linear-gradient(135deg,#d97a8c,#f3c4cd,#b8324f)',f:'serif',dec:'❦',r:10}],
 ['dawn','새벽 감성','로맨스·감성','phone',{bg:'#22243f',cd:'#2f3256',ink:'#f2ecf6',sub:'#a8a3c5',ac:'#f0a4b8',ac2:'#4a4e7d',ln:'#3d4170',ban:'linear-gradient(135deg,#43477e,#f0a4b8,#fbd3a6)',f:'sans',dec:'☾',r:18,dk:1}],
 ['secret','기밀 문서','기밀·시스템','file',{bg:'#e9dfc6',cd:'#f4ecd6',ink:'#2d2a22',sub:'#7d7461',ac:'#b91c1c',ac2:'#e0d3b1',ln:'#c9bb94',ban:'linear-gradient(135deg,#b5a681,#d8cba6)',f:'mono',dec:'■',r:2}],
 ['terminal','터미널','기밀·시스템','file',{bg:'#0b0f0c',cd:'#101712',ink:'#9ef0a8',sub:'#4e8a58',ac:'#39ff6a',ac2:'#173a20',ln:'#1d3a24',ban:'linear-gradient(135deg,#0f2a16,#1c4a28)',f:'mono',dec:'>',r:4,dk:1}],
 ['gothic','고딕 장미','고딕·판타지','center',{bg:'#120c10',cd:'#1d1419',ink:'#ecdfe3',sub:'#9a8088',ac:'#b3123b',ac2:'#3a1c26',ln:'#3a252d',ban:'linear-gradient(135deg,#3a0b1a,#7a1030,#1a0a10)',f:'serif',dec:'✠',r:2,dk:1}],
 ['grimoire','마법서','고딕·판타지','letter',{bg:'#163126',cd:'#1d3d30',ink:'#efe6c8',sub:'#b5a878',ac:'#d8b25a',ac2:'#2b5242',ln:'#3d6553',ban:'linear-gradient(135deg,#2b5242,#d8b25a,#1d3d30)',f:'serif',dec:'✧',r:6,dk:1}],
 ['feed','인스타 피드','SNS·일상','social',{bg:'#fafafa',cd:'#ffffff',ink:'#262626',sub:'#8e8e8e',ac:'#e1306c',ac2:'#fde3ec',ln:'#efefef',ban:'linear-gradient(135deg,#feda75,#fa7e1e,#d62976,#962fbf)',f:'sans',dec:'♥',r:14}],
 ['vlog','브이로그 일상','SNS·일상','cards',{bg:'#f1ede4',cd:'#ffffff',ink:'#3a3631',sub:'#948c80',ac:'#6b8f71',ac2:'#e3ebdf',ln:'#e6e0d4',ban:'linear-gradient(135deg,#c9d8c5,#f1e7d2,#d6c4a8)',f:'round',dec:'◍',r:16}],
 ['darkphone','다크 모드 폰','휴대폰·디지털','phone',{bg:'#0e0e10',cd:'#1c1c1f',ink:'#f2f2f5',sub:'#8d8d95',ac:'#0a84ff',ac2:'#2c2c30',ln:'#2c2c30',ban:'linear-gradient(135deg,#1e3a8a,#0a84ff)',f:'sans',dec:'●',r:20,dk:1}],
 ['pixel','픽셀 게임기','휴대폰·디지털','cards',{bg:'#c9d6b1',cd:'#e2ebcf',ink:'#1f2a12',sub:'#55683a',ac:'#3d5a1e',ac2:'#b5c697',ln:'#8fa06c',ban:'linear-gradient(135deg,#8fa06c,#b5c697)',f:'mono',dec:'▶',r:0}],
 ['campus','노트 필기','캠퍼스·청춘','letter',{bg:'#eef3fb',cd:'#ffffff',ink:'#1f3a6b',sub:'#7a8fb3',ac:'#3b82f6',ac2:'#dbe7fb',ln:'#cfdcf2',ban:'linear-gradient(135deg,#93c5fd,#e0ecff)',f:'hand',dec:'✎',r:8}],
 ['summer','여름 교복','캠퍼스·청춘','social',{bg:'#e9f7f6',cd:'#ffffff',ink:'#14403e',sub:'#6aa09c',ac:'#14b8a6',ac2:'#ccf0ec',ln:'#d4eeeb',ban:'linear-gradient(135deg,#7dd3c8,#e0f7f4,#fde68a)',f:'round',dec:'✺',r:16}],
 ['survive','생존 기록','아포칼립스·생존','file',{bg:'#3a352b',cd:'#4a4437',ink:'#e6dcc2',sub:'#a99c7c',ac:'#d97706',ac2:'#5c5442',ln:'#5c5442',ban:'linear-gradient(135deg,#5c5442,#8a6a2e)',f:'mono',dec:'△',r:2,dk:1}],
 ['ink','먹과 인장','동양풍·신령','center',{bg:'#efe9dc',cd:'#f8f4ea',ink:'#1f1f1f',sub:'#7a7468',ac:'#b91c1c',ac2:'#e6dfcf',ln:'#d6cdb8',ban:'linear-gradient(135deg,#2b2b2b,#6b6b6b,#d6cdb8)',f:'serif',dec:'印',r:2}],
 ['celadon','청자 신령','동양풍·신령','letter',{bg:'#dde9e3',cd:'#f3f8f5',ink:'#1e3a34',sub:'#6f8c84',ac:'#4f8f80',ac2:'#cfe3dc',ln:'#bcd5cc',ban:'linear-gradient(135deg,#9ec7bb,#e6f1ec,#b08d57)',f:'serif',dec:'❖',r:12}],
 ['royal','왕실 문장','서양·로판','center',{bg:'#14213d',cd:'#1b2b4d',ink:'#f3ead6',sub:'#b9ae92',ac:'#d4af37',ac2:'#263a63',ln:'#33497a',ban:'linear-gradient(135deg,#263a63,#d4af37,#14213d)',f:'serif',dec:'❖',r:6,dk:1}],
 ['blossom','장미 정원 로판','서양·로판','cards',{bg:'#f7eef2',cd:'#fffbfd',ink:'#4a2236',sub:'#a8788f',ac:'#a8456f',ac2:'#f2dbe6',ln:'#ead2dd',ban:'linear-gradient(135deg,#e7b3c8,#fff,#c58aa6)',f:'serif',dec:'❀',r:16}],
 ['office','사원증','현대·전문직','file',{bg:'#eef1f5',cd:'#ffffff',ink:'#0f172a',sub:'#64748b',ac:'#2563eb',ac2:'#dbe7fb',ln:'#e2e8f0',ban:'linear-gradient(135deg,#1e3a8a,#2563eb)',f:'sans',dec:'▣',r:12}],
 ['doctor','메디컬 차트','현대·전문직','cards',{bg:'#e9f5f3',cd:'#ffffff',ink:'#0f3b37',sub:'#5f8f89',ac:'#0d9488',ac2:'#d1efe9',ln:'#d4ebe7',ban:'linear-gradient(135deg,#5eead4,#ccfbf1)',f:'sans',dec:'✚',r:10}],
 ['y2k','90s 다이어리','레트로·청춘','social',{bg:'#fff3c4',cd:'#fffdf2',ink:'#3a2a63',sub:'#8a77b8',ac:'#ff5fa2',ac2:'#c6f3ff',ln:'#f0dfa0',ban:'linear-gradient(135deg,#ff9ad1,#c6f3ff,#fff3a0)',f:'round',dec:'★',r:14}],
 ['film','필름 사진관','레트로·청춘','letter',{bg:'#2a2520',cd:'#f3ecdf',ink:'#2a2520',sub:'#8a7e6c',ac:'#c2410c',ac2:'#e5dccb',ln:'#d8ccb6',ban:'linear-gradient(135deg,#6b5a45,#c9b38f)',f:'serif',dec:'◎',r:4}]];


const STRU=[['center','센터','◎'],['cards','카드','▦'],['letter','편지','▱'],['social','SNS','◍'],['file','파일','▤'],['phone','휴대폰','▯']];

/* 공용 조각 · 세련 v2: 단단한 1px 테두리 대신 반투명 머리카락 선 + 두 겹 그림자 */
const SH=t=>`0 0 0 1px ${t.ln}${t.dk?'':'cc'},0 1px 2px rgba(0,0,0,${t.dk?.3:.04}),0 16px 30px -22px rgba(0,0,0,${t.dk?.8:.32})`;
const SHEEN='linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 55%)';
const F=k=>`<span data-f="${k}">${E(C[k])}</span>`;
const tags=()=>C.tags.split(/[,，\s]+/).map(x=>x.trim()).filter(Boolean).map(x=>x[0]==='#'?x:'#'+x);
const pill=(t,x)=>`<span style="display:inline-block;background:${t.dk?'rgba(255,255,255,.08)':t.ac2};color:${t.dk?t.sub:t.ink};border-radius:999px;padding:3px 10px;font-size:11px;letter-spacing:.01em;margin:2px;opacity:.92">${E(x)}</span>`;
const box=(t,inner,extra='')=>`<div style="background:${t.cd};box-shadow:${SH(t)};border-radius:${t.r}px;padding:16px 18px;${extra}">${inner}</div>`;
const sec=(t,ttl)=>`<div style="display:flex;align-items:center;gap:8px;font-family:${FONT[t.f]};color:${t.ac};font-size:11px;font-weight:700;letter-spacing:.18em;margin-bottom:10px"><span style="font-size:10px;opacity:.8">${t.dec}</span><span>${ttl}</span><span style="flex:1;height:1px;background:${t.ln};opacity:.9"></span></div>`;
const isPct=v=>/^\d{1,3}%$/.test(String(v).trim());
const val=(t,b)=>isPct(b)?`<span style="display:inline-flex;align-items:center;gap:6px;width:100%"><span style="flex:1;height:5px;border-radius:9px;background:${t.dk?'rgba(255,255,255,.12)':t.ac2};overflow:hidden"><span style="display:block;width:${parseInt(b)}%;height:100%;background:${t.ac}"></span></span><b style="font-size:11px;color:${t.ac}">${E(b)}</b></span>`:E(b);
const rows=t=>C.pf.map(([a,b],i)=>`<div style="display:flex;gap:12px;padding:7px 0;${i?`border-top:1px solid ${t.ln};`:''}font-size:12.5px;align-items:center"><span style="width:56px;flex:none;color:${t.ac};font-weight:700">${E(a)}</span><span style="color:${t.ink};flex:1;min-width:0" data-f="pf.${i}">${val(t,b)}</span></div>`).join('');
const banner=(t,h=70)=>`<div style="height:${h}px;border-radius:${Math.max(t.r-4,0)}px;background:${SHEEN},repeating-linear-gradient(135deg,rgba(255,255,255,.07) 0 1px,transparent 1px 9px),${t.ban};box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);position:relative;overflow:hidden"><span style="position:absolute;right:4%;top:50%;transform:translateY(-50%);font-size:${Math.round(h*1.15)}px;line-height:1;color:rgba(255,255,255,.3);font-family:${FONT.serif}">${t.dec}</span><span style="position:absolute;left:14px;bottom:10px;font-size:9.5px;letter-spacing:.32em;color:rgba(255,255,255,.88);font-weight:600">${E((C.en||'').toUpperCase())}</span></div>`;
/* 구조 6가지 */
const R={
center:t=>`<div style="background:${t.bg};padding:18px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink};display:flex;flex-direction:column;gap:12px">
 ${box(t,`<div style="text-align:center;color:${t.sub};font-size:11px;letter-spacing:.4em">${t.dec} · ${t.dec} · ${t.dec}</div>${banner(t,56)}<div style="text-align:center;font-family:${FONT[t.f]};margin-top:12px"><div style="font-size:13px;color:${t.sub}">${F('title')}</div><div style="font-size:26px;font-weight:700;margin:4px 0">${F('name')}</div><div style="font-size:10px;letter-spacing:.3em;color:${t.ac}">${E(C.en)}</div><div style="font-style:italic;margin:12px 0 8px;font-size:14px">“${F('quote')}”</div><div>${tags().map(x=>pill(t,x)).join('')}</div></div>`)}
 ${box(t,sec(t,L[0])+rows(t))}
 ${box(t,sec(t,L[1])+`<div style="font-size:12.5px;line-height:1.8">${F('story')}</div>`)}</div>`,
cards:t=>`<div style="background:${t.bg};padding:16px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink};display:grid;grid-template-columns:1fr 1fr;gap:10px">
 ${box(t,`${banner(t,64)}<div style="font-family:${FONT[t.f]};margin-top:12px"><div style="font-size:12px;color:${t.sub}">${F('title')}</div><div style="font-size:24px;font-weight:700">${F('name')}</div><div style="font-size:10px;letter-spacing:.3em;color:${t.ac}">${E(C.en)}</div><div style="margin:10px 0 6px;font-size:13.5px;font-weight:700">“${F('quote')}”</div>${tags().map(x=>pill(t,x)).join('')}</div>`,'grid-column:1/-1')}
 ${box(t,sec(t,L[0])+C.pf.map(([a,b])=>`<div style="font-size:11px;color:${t.ac};font-weight:700;margin-top:6px">${E(a)}</div><div style="font-size:12.5px">${val(t,b)}</div>`).join(''),'padding:13px')}
 ${box(t,sec(t,L[1])+`<div style="font-size:12px;line-height:1.75">${F('story')}</div>`,'padding:13px')}</div>`,
letter:t=>`<div style="background:${t.bg};padding:18px;font-family:${FONT[t.f]};color:${t.ink}">
 <div style="background:${t.cd} repeating-linear-gradient(transparent 0 27px,${t.ln}${t.dk?'':'99'} 27px 28px);border-radius:${t.r}px;padding:24px 22px;box-shadow:${SH(t)};position:relative">
  <div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%) rotate(-2deg);width:92px;height:20px;background:linear-gradient(90deg,${t.ac2},${t.cd} 50%,${t.ac2});opacity:.88;box-shadow:0 2px 4px -2px rgba(0,0,0,.2)"></div>
  <div style="text-align:center;color:${t.ac};font-size:12px;letter-spacing:.3em">${t.dec} ${F('title')} ${t.dec}</div>
  <div style="margin:16px 0 4px;font-size:13px;color:${t.sub}">To. 당신에게</div>
  <div style="font-size:15px;line-height:28px">“${F('quote')}”<br>${F('story')}</div>
  <div style="margin:14px 0;border-top:1px dashed ${t.ln}"></div>
  ${rows(t)}
  <div style="text-align:right;margin-top:14px"><div style="font-size:12px;color:${t.sub}">From.</div><div style="font-size:22px;font-weight:700">${F('name')}</div><div style="font-size:10px;letter-spacing:.3em;color:${t.ac}">${E(C.en)}</div></div>
  <div style="margin-top:8px">${tags().map(x=>pill(t,x)).join('')}</div></div></div>`,
social:t=>`<div style="background:${t.bg};padding:16px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink}">
 <div style="background:${t.cd};box-shadow:${SH(t)};border-radius:${t.r}px;overflow:hidden">
  <div style="height:90px;background:${t.ban}"></div>
  <div style="padding:0 16px 16px"><div style="width:74px;height:74px;border-radius:50%;background:${t.ban};border:4px solid ${t.cd};margin-top:-37px;display:grid;place-items:center;color:#fff;font-size:22px">${t.dec}</div>
   <div style="font-family:${FONT[t.f]};font-size:20px;font-weight:700;margin-top:6px">${F('name')} <span style="color:${t.ac};font-size:14px">✓</span></div>
   <div style="font-size:11.5px;color:${t.sub}">@${E(C.en.toLowerCase().replace(/\s+/g,'_'))} · ${F('title')}</div>
   <div style="font-size:13px;margin:8px 0">${F('quote')} ${tags().map(x=>`<span style="color:${t.ac}">${E(x)}</span>`).join(' ')}</div>
   <div style="display:flex;justify-content:space-around;text-align:center;border-top:1px solid ${t.ln};border-bottom:1px solid ${t.ln};padding:8px 0;font-size:11px;color:${t.sub}"><div><b style="display:block;color:${t.ink};font-size:14px">29</b>게시물</div><div><b style="display:block;color:${t.ink};font-size:14px">1.2k</b>팔로워</div><div><b style="display:block;color:${t.ink};font-size:14px">1</b>팔로잉</div></div>
   <div style="display:flex;gap:10px;margin:12px 0;overflow:hidden">${C.pf.map(([a,b])=>`<div style="text-align:center;width:64px;flex:none"><div style="width:52px;height:52px;margin:0 auto;border-radius:50%;border:2px solid ${t.ac};padding:3px"><div style="width:100%;height:100%;border-radius:50%;background:${t.ac2};display:grid;place-items:center;font-size:10px;color:${t.ink};text-align:center;line-height:1.2;overflow:hidden;padding:2px">${E(b.slice(0,8))}</div></div><div style="font-size:10.5px;color:${t.sub};margin-top:3px">${E(a)}</div></div>`).join('')}</div>
   <div style="background:${t.ac2};border-radius:${Math.max(t.r-6,0)}px;padding:10px 12px;font-size:12px;line-height:1.7"><b style="display:block;font-size:10px;letter-spacing:.2em;color:${t.ac};margin-bottom:3px">PINNED</b>${F('story')}</div></div></div></div>`,
file:t=>`<div style="background:${t.bg};padding:16px;font-family:${FONT.mono};color:${t.ink}">
 <div style="background:${t.cd};box-shadow:${SH(t)};border-radius:${t.r}px;padding:16px;position:relative">
  <div style="display:flex;justify-content:space-between;font-size:10.5px;color:${t.sub};border-bottom:2px solid ${t.ink};padding-bottom:6px"><span>FILE NO. 0429</span><span>${F('title')}</span></div>
  <div style="position:absolute;right:14px;top:34px;border:1.5px solid ${t.ac};box-shadow:inset 0 0 0 2px ${t.cd},inset 0 0 0 3px ${t.ac};color:${t.ac};font-weight:800;font-size:11px;padding:4px 10px;transform:rotate(8deg);letter-spacing:.2em;opacity:.88">CLASSIFIED</div>
  <div style="display:flex;gap:12px;margin-top:14px"><div style="width:78px;height:96px;flex:none;background:repeating-linear-gradient(135deg,${t.ac2} 0 6px,${t.cd} 6px 12px);box-shadow:inset 0 0 0 1px ${t.ln};display:grid;place-items:center"><span style="background:${t.cd};color:${t.sub};font-size:9px;letter-spacing:.25em;padding:3px 6px;box-shadow:0 0 0 1px ${t.ln}">PHOTO</span></div>
   <div style="min-width:0"><div style="font-size:10px;color:${t.sub}">NAME</div><div style="font-family:${FONT[t.f]};font-size:20px;font-weight:700">${F('name')}</div><div style="font-size:10px;letter-spacing:.2em;color:${t.ac}">${E(C.en)}</div><div style="font-size:11px;margin-top:6px">${tags().join(' ')}</div></div></div>
  <div style="margin-top:12px;font-size:12px">${C.pf.map(([a,b])=>`<div style="display:flex;gap:8px;padding:4px 0;border-bottom:1px dashed ${t.ln}"><span style="width:64px;flex:none;color:${t.sub}">${E(a)}</span><span style="flex:1">${val(t,b)}</span></div>`).join('')}</div>
  <div style="margin-top:12px;font-size:10px;color:${t.sub}">${L[1]}</div><div style="font-size:12px;line-height:1.75">${F('story')} <span style="background:${t.ink};color:${t.ink}">████████</span></div>
  <div style="margin-top:10px;font-size:12px;border-left:3px solid ${t.ac};padding-left:8px">"${F('quote')}"</div></div></div>`,
phone:t=>`<div style="background:${t.bg};padding:18px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink}">
 <div style="background:${t.cd};border:1px solid ${t.ln};border-radius:32px;padding:12px 12px 14px;max-width:300px;margin:0 auto;box-shadow:0 0 0 1px ${t.ln},0 0 0 5px ${t.dk?'#000':'rgba(0,0,0,.82)'},0 24px 40px -22px rgba(0,0,0,.55)">
  <div style="display:flex;justify-content:space-between;font-size:10px;color:${t.sub};padding:0 8px"><span style="font-weight:600">23:41</span><span style="display:flex;align-items:flex-end;gap:2px;height:8px">${[35,55,78,100].map(h=>`<i style="display:block;width:2.5px;height:${h}%;border-radius:1px;background:${t.sub}"></i>`).join('')}<i style="display:block;width:15px;height:8px;margin-left:4px;border-radius:2.5px;box-shadow:inset 0 0 0 1px ${t.sub};padding:1.5px;box-sizing:border-box"><i style="display:block;width:65%;height:100%;border-radius:1px;background:${t.sub}"></i></i></span></div>
  <div style="display:flex;align-items:center;gap:8px;padding:10px 6px;border-bottom:1px solid ${t.ln}"><div style="width:34px;height:34px;border-radius:50%;background:${t.ban};display:grid;place-items:center;color:#fff;font-size:13px">${t.dec}</div><div><div style="font-weight:700;font-size:14px;font-family:${FONT[t.f]}">${F('name')}</div><div style="font-size:10px;color:${t.ac}">${E(C.en)} · 온라인</div></div></div>
  <div style="display:flex;flex-direction:column;gap:7px;padding:12px 4px;font-size:12.5px">
   <div style="align-self:center;font-size:10px;color:${t.sub}">${F('title')}</div>
   <div style="background:${t.ac2};border-radius:4px 16px 16px 16px;padding:8px 11px;max-width:82%">${F('quote')}</div>
   <div style="background:${t.ac2};border-radius:4px 16px 16px 16px;padding:8px 11px;max-width:86%;line-height:1.65">${C.pf.map(([a,b])=>`<b style="color:${t.ac}">${E(a)}</b> ${E(b)}`).join('<br>')}</div>
   <div style="align-self:flex-end;background:${t.ac};color:#fff;border-radius:16px 4px 16px 16px;padding:8px 11px;max-width:82%;line-height:1.65">${F('story')}</div>
   <div style="align-self:flex-end;font-size:10px;color:${t.sub}">읽음 · ${tags().join(' ')}</div></div>
  <div style="border:1px solid ${t.ln};border-radius:999px;padding:7px 12px;font-size:11px;color:${t.sub}">메시지 보내기…</div></div></div>`};

const DEF_GX={
 sentinel:{type:'센티넬',rank:'S',ability:'',guide:72,rampage:35,match:94,center:''},
 omega:{sg:'알파',scent:'',cycle:'',mark:'각인 전',supp:'',dom:80},
 hunter:{rank:'S',cls:'',lv:87,gate:'',skill:'',guild:''},
 regress:{n:7,point:'',goal:'',left:3,know:''},
 beast:{species:'',form:'',instinct:60,trait:'',ears:''},
 idol:{agency:'',pos:'',fandom:'',debut:'',group:''},
 rofan:{family:'',title:'공작',crest:'',domain:'',engage:'',rep:78,role:'',flag:40,motto:''}};
const GX=[['sentinel','센티넬버스',[['type','구분',['센티넬','가이드']],['rank','등급',['S','A','B','C']],['ability','능력'],['center','소속'],['guide','가이딩 안정도','r'],['rampage','폭주 위험','r'],['match','매칭률','r']]],
 ['omega','오메가버스',[['sg','2차 성별',['알파','베타','오메가','우성 알파','열성 오메가']],['scent','페로몬 향'],['cycle','주기'],['mark','각인',['각인 전','각인 완료','임시 각인']],['supp','억제제'],['dom','페로몬 세기','r']]],
 ['hunter','헌터·게이트',[['rank','각성 등급',['S','A','B','C','F']],['cls','클래스'],['lv','레벨','n'],['skill','스킬'],['gate','기록'],['guild','길드']]],
 ['regress','회귀·빙의',[['n','회차','n'],['point','돌아온 시점'],['goal','목표'],['left','남은 시나리오','n'],['know','비밀']]],
 ['beast','수인·이종족',[['species','종족'],['form','변신 상태'],['ears','표식 이모지'],['instinct','본능','r'],['trait','특징']]],
 ['idol','아이돌·연예계',[['group','그룹'],['agency','소속사'],['pos','포지션'],['fandom','팬덤'],['debut','데뷔']]],
 ['rofan','로판물',[['family','가문'],['title','작위',['황제','황태자','황녀','대공','공작','후작','백작','자작','남작','영애','기사']],['crest','문장 이모지'],['domain','영지'],['engage','혼약'],['motto','가훈'],['role','원작 속 역할'],['rep','사교계 평판','r'],['flag','사망 플래그','r']]]];
const gauge=(t,label,v,col,dark)=>`<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;font-size:11px;color:${t.sub}"><span>${E(label)}</span><b style="color:${col}">${E(v)}%</b></div><div style="height:7px;border-radius:9px;background:${dark?'rgba(255,255,255,.12)':t.ac2};overflow:hidden"><div style="width:${Math.max(0,Math.min(100,+v||0))}%;height:100%;background:${col}"></div></div></div>`;
const head=(t,sz=24)=>`<div style="font-family:${FONT[t.f]}"><div style="font-size:12px;color:${t.sub}">${F('title')}</div><div style="font-size:${sz}px;font-weight:700;line-height:1.15">${F('name')}</div><div style="font-size:10px;letter-spacing:.3em;color:${t.ac}">${E(C.en)}</div></div>`;
const SGN={'알파':'α','우성 알파':'α','베타':'β','오메가':'Ω','열성 오메가':'Ω'};
Object.assign(R,{
g_sentinel:t=>{const g=C.gx.sentinel;const sen=g.type==='센티넬';return `<div style="background:${t.bg};padding:16px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink}">
 <div style="background:${t.cd};box-shadow:${SH(t)};border-radius:${t.r}px;overflow:hidden">
  <div style="background:${t.ban};color:#fff;padding:9px 14px;display:flex;justify-content:space-between;font-size:10.5px;letter-spacing:.15em"><span>${E(g.center)}</span><span>${sen?'SENTINEL':'GUIDE'} REGISTRY</span></div>
  <div style="display:flex;gap:14px;padding:14px">
   <div style="width:84px;flex:none;text-align:center"><div style="width:84px;height:84px;border-radius:${t.r}px;border:2px solid ${t.ac};display:grid;place-items:center;font-size:46px;font-weight:900;color:${t.ac};font-family:${FONT[t.f]};background:${t.ac2}">${E(g.rank)}</div><div style="font-size:10px;color:${t.sub};margin-top:4px">등급</div></div>
   <div style="min-width:0;flex:1">${head(t,22)}<div style="margin-top:6px;display:inline-block;background:${sen?t.ac:t.ac2};color:${sen?'#fff':t.ink};border-radius:999px;padding:2px 10px;font-size:11px;font-weight:700">${E(g.type)}</div><div style="font-size:12px;margin-top:6px">↯ ${E(g.ability)}</div></div></div>
  <div style="padding:0 14px 12px">${gauge(t,sen?'가이딩 안정도':'가이딩 여력',g.guide,t.ac,t.dk)}${sen?gauge(t,'폭주 위험',g.rampage,'#ef4444',t.dk):''}
   <div style="display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px;border-radius:${t.r}px;background:${t.ac2}"><div style="width:52px;height:52px;border-radius:50%;background:conic-gradient(${t.ac} ${g.match*3.6}deg,${t.dk?'rgba(255,255,255,.15)':'#fff'} 0);display:grid;place-items:center"><div style="width:40px;height:40px;border-radius:50%;background:${t.ac2};display:grid;place-items:center;font-size:12px;font-weight:800">${E(g.match)}%</div></div><div style="font-size:12px;line-height:1.6"><b>매칭률</b><br>“${F('quote')}”</div></div>
   <div style="font-size:12px;margin-top:10px;line-height:1.75;color:${t.sub}">${F('story')}</div></div></div></div>`},
g_omega:t=>{const g=C.gx.omega;const sym=SGN[g.sg]||'·';const notes=g.scent.split(/[·,]/).map(x=>x.trim()).filter(Boolean);return `<div style="background:${t.bg};padding:16px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink}">
 <div style="background:${t.cd};box-shadow:${SH(t)};border-radius:${t.r}px;padding:16px;position:relative;overflow:hidden">
  <div style="position:absolute;right:-14px;top:-28px;font-size:150px;font-family:${FONT.serif};color:${t.ac};opacity:.13;line-height:1">${sym}</div>
  <div style="display:flex;gap:12px;align-items:center"><div style="width:62px;height:62px;flex:none;border-radius:50%;background:${t.ban};display:grid;place-items:center;color:#fff;font-size:30px;font-family:${FONT.serif}">${sym}</div><div>${head(t,22)}</div></div>
  <div style="margin:12px 0 4px;display:flex;gap:6px;flex-wrap:wrap"><span style="background:${t.ac};color:#fff;border-radius:999px;padding:2px 11px;font-size:11.5px;font-weight:700">${E(g.sg)}</span><span style="border:1px solid ${t.ln};border-radius:999px;padding:2px 10px;font-size:11.5px">${E(g.mark)}</span><span style="border:1px solid ${t.ln};border-radius:999px;padding:2px 10px;font-size:11.5px">${E(g.supp)}</span></div>
  <div style="margin-top:10px;border:1px solid ${t.ln};border-radius:${Math.max(t.r-4,0)}px;padding:10px 12px;background:${t.ac2}"><div style="font-size:10px;letter-spacing:.25em;color:${t.ac};margin-bottom:6px">PHEROMONE NOTES</div>${notes.map((n,i)=>`<div style="display:flex;justify-content:space-between;font-size:12px;padding:3px 0;${i?`border-top:1px dashed ${t.ln}`:''}"><span style="color:${t.sub}">${['TOP','MIDDLE','BASE','+'][Math.min(i,3)]}</span><span>${E(n)}</span></div>`).join('')}</div>
  ${gauge(t,'페로몬 세기',g.dom,t.ac,t.dk)}
  <div style="display:flex;gap:4px;margin-top:8px">${Array.from({length:14},(_,i)=>`<span style="flex:1;height:18px;border-radius:4px;background:${i>=10&&i<13?t.ac:t.ac2}"></span>`).join('')}</div><div style="font-size:11px;color:${t.sub};margin-top:4px">${E(g.cycle)}</div>
  <div style="font-style:italic;font-size:13px;margin-top:10px">“${F('quote')}”</div></div></div>`},
g_hunter:t=>{const g=C.gx.hunter;return `<div style="background:${t.bg};padding:16px;font-family:${FONT.mono};color:${t.ink}">
 <div style="border:1px solid ${t.ac};border-radius:${t.r}px;background:${t.cd};box-shadow:0 0 18px ${t.ac}55,inset 0 0 18px ${t.ac}22;padding:14px">
  <div style="text-align:center;font-size:12px;color:${t.ac};letter-spacing:.2em;border-bottom:1px solid ${t.ac}66;padding-bottom:6px">[ 상 태 창 ]</div>
  <div style="display:grid;grid-template-columns:80px 1fr;gap:4px 10px;font-size:12.5px;margin-top:10px"><span style="color:${t.sub}">이름</span><b>${F('name')}</b><span style="color:${t.sub}">레벨</span><b>LV. ${E(g.lv)}</b><span style="color:${t.sub}">등급</span><b style="color:${t.ac}">${E(g.rank)}급 각성자</b><span style="color:${t.sub}">클래스</span><span>${E(g.cls)}</span><span style="color:${t.sub}">길드</span><span>${E(g.guild)}</span></div>
  <div style="margin-top:10px;font-size:11px;color:${t.sub}">[스킬]</div><div style="font-size:12.5px">${E(g.skill)}</div>
  <div style="margin-top:8px;font-size:11px;color:${t.sub}">[기록]</div><div style="font-size:12.5px">${E(g.gate)}</div>
  ${gauge(t,'HP',88,'#ef4444',t.dk)}${gauge(t,'MP',64,t.ac,t.dk)}
  <div style="margin-top:8px;border:1px solid ${t.ac}66;padding:8px;font-size:12px">▶ 시스템: “${F('quote')}”</div></div></div>`},
g_regress:t=>{const g=C.gx.regress;const n=Math.max(1,Math.min(12,+g.n||1));return `<div style="background:${t.bg};padding:16px;font-family:${FONT[t.f]};color:${t.ink}">
 <div style="background:${t.cd};box-shadow:${SH(t)};border-radius:${t.r}px;padding:16px">
  <div style="display:flex;justify-content:space-between;align-items:flex-end"><div>${head(t,22)}</div><div style="text-align:right"><div style="font-size:42px;font-weight:900;color:${t.ac};line-height:1">${n}</div><div style="font-size:10px;color:${t.sub};letter-spacing:.2em">회차</div></div></div>
  <div style="display:flex;gap:3px;margin:12px 0">${Array.from({length:n},(_,i)=>`<span style="flex:1;height:6px;border-radius:3px;background:${i<n-1?t.sub:t.ac};opacity:${i<n-1?.45:1}"></span>`).join('')}</div>
  <div style="border-left:2px solid ${t.ac};padding-left:12px;font-size:12.5px;line-height:1.9"><div><b>돌아온 시점</b> ${E(g.point)}</div><div><b>목표</b> ${E(g.goal)}</div><div><b>남은 시나리오</b> ${E(g.left)}개</div><div><b>비밀</b> ${E(g.know)}</div></div>
  <div style="margin-top:12px;font-size:12.5px;line-height:1.8;color:${t.sub}">${F('story')}</div>
  <div style="margin-top:10px;text-align:center;font-style:italic">“${F('quote')}”</div></div></div>`},
g_beast:t=>{const g=C.gx.beast;return `<div style="background:${t.bg};padding:16px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink}">
 <div style="background:${t.cd};box-shadow:${SH(t)};border-radius:${t.r}px;padding:16px;position:relative">
  <div style="position:absolute;right:12px;top:10px;font-size:40px">${E(g.ears)}</div>
  ${head(t,24)}<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span style="background:${t.ac};color:#fff;border-radius:999px;padding:2px 10px;font-size:11.5px;font-weight:700">${E(g.species)}</span><span style="border:1px solid ${t.ln};border-radius:999px;padding:2px 10px;font-size:11.5px">${E(g.form)}</span></div>
  ${gauge(t,'본능',g.instinct,t.ac,t.dk)}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;font-size:12px">${C.pf.slice(0,2).map(([a,b])=>`<div style="background:${t.ac2};border-radius:${Math.max(t.r-6,0)}px;padding:8px"><div style="color:${t.sub};font-size:10.5px">${E(a)}</div>${E(b)}</div>`).join('')}</div>
  <div style="margin-top:10px;font-size:12.5px">☾ ${E(g.trait)}</div><div style="margin-top:8px;font-style:italic;font-size:13px">“${F('quote')}”</div></div></div>`},
g_idol:t=>{const g=C.gx.idol;return `<div style="background:${t.bg};padding:18px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink}">
 <div style="background:${t.cd};border-radius:${t.r}px;padding:10px;box-shadow:0 10px 26px rgba(0,0,0,.15);max-width:270px;margin:0 auto">
  <div style="height:250px;border-radius:${Math.max(t.r-4,0)}px;background:${t.ban};position:relative;overflow:hidden"><div style="position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 45%,transparent 60%)"></div><div style="position:absolute;left:12px;top:10px;color:#fff;font-weight:900;letter-spacing:.2em;font-size:12px">${E(g.group)}</div><div style="position:absolute;left:12px;bottom:12px;color:#fff"><div style="font-size:26px;font-weight:900;font-family:${FONT[t.f]}">${F('name')}</div><div style="font-size:10px;letter-spacing:.3em">${E(C.en)}</div></div></div>
  <div style="padding:10px 4px 2px;font-size:12px;display:grid;grid-template-columns:62px 1fr;gap:3px 8px"><span style="color:${t.sub}">포지션</span><b>${E(g.pos)}</b><span style="color:${t.sub}">소속사</span><span>${E(g.agency)}</span><span style="color:${t.sub}">팬덤</span><span style="color:${t.ac};font-weight:700">${E(g.fandom)}</span><span style="color:${t.sub}">데뷔</span><span>${E(g.debut)}</span></div>
  <div style="text-align:center;font-size:12.5px;margin-top:8px;font-style:italic">“${F('quote')}” ♡</div></div></div>`}});
STRU.push(['g_sentinel','센티넬','↯'],['g_omega','오메가버스','Ω'],['g_hunter','상태창','▣'],['g_regress','회귀','↺'],['g_beast','수인','✿'],['g_idol','포토카드','✦']);
TH.push(
 ['s_center','센터 등록증','센티넬버스','g_sentinel',{bg:'#eef3f8',cd:'#ffffff',ink:'#0f2338',sub:'#6b7f95',ac:'#1d6fd6',ac2:'#e3eefb',ln:'#dbe5f1',ban:'linear-gradient(90deg,#0f2338,#1d6fd6)',f:'sans',dec:'◆',r:12}],
 ['s_alarm','폭주 경보','센티넬버스','g_sentinel',{bg:'#120708',cd:'#1d0d0f',ink:'#f5e6e6',sub:'#b08a8d',ac:'#ef4444',ac2:'#3a1417',ln:'#3a1a1d',ban:'repeating-linear-gradient(135deg,#ef4444 0 14px,#1d0d0f 14px 28px)',f:'mono',dec:'△',r:4,dk:1}],
 ['s_guide','가이딩 블루','센티넬버스','g_sentinel',{bg:'#0c1a2e',cd:'#11243f',ink:'#e6f1ff',sub:'#8aa6c8',ac:'#38bdf8',ac2:'#173254',ln:'#1d3a60',ban:'linear-gradient(90deg,#0ea5e9,#6366f1)',f:'sans',dec:'◈',r:16,dk:1}],
 ['o_alpha','알파 블랙','오메가버스','g_omega',{bg:'#0f0f10',cd:'#18181b',ink:'#f4ede0',sub:'#a39a8a',ac:'#c9a24d',ac2:'#26231e',ln:'#2f2b24',ban:'linear-gradient(135deg,#3a2f1a,#c9a24d)',f:'serif',dec:'α',r:6,dk:1}],
 ['o_peach','오메가 피치','오메가버스','g_omega',{bg:'#fdf0ee',cd:'#fffaf8',ink:'#5c2f33',sub:'#b48a8c',ac:'#e9788a',ac2:'#fbe1e2',ln:'#f3d6d6',ban:'linear-gradient(135deg,#f9b4bf,#fde2d3)',f:'serif',dec:'Ω',r:22}],
 ['o_label','페로몬 라벨','오메가버스','g_omega',{bg:'#ece6da',cd:'#f8f4ec',ink:'#2b2620',sub:'#8a8070',ac:'#6b5a45',ac2:'#e6dece',ln:'#d4c9b4',ban:'linear-gradient(135deg,#6b5a45,#b8a483)',f:'serif',dec:'β',r:2}],
 ['h_system','시스템 상태창','헌터·게이트','g_hunter',{bg:'#050a18',cd:'rgba(15,40,90,.55)',ink:'#dbeafe',sub:'#7fa2d6',ac:'#3b82f6',ac2:'#0f2750',ln:'#1e3a8a',ban:'linear-gradient(90deg,#1e3a8a,#3b82f6)',f:'mono',dec:'▣',r:4,dk:1}],
 ['r_time','회귀 타임라인','회귀·빙의','g_regress',{bg:'#1c1814',cd:'#26211b',ink:'#efe4d0',sub:'#a8977b',ac:'#d4a253',ac2:'#3a3226',ln:'#3d3428',ban:'linear-gradient(135deg,#3a3226,#d4a253)',f:'serif',dec:'↺',r:8,dk:1}],
 ['b_wolf','수인 등록증','수인·이종족','g_beast',{bg:'#f3ece2',cd:'#fffaf3',ink:'#3a2a1c',sub:'#957c63',ac:'#a0522d',ac2:'#efe2d1',ln:'#e4d4bd',ban:'linear-gradient(135deg,#a0522d,#e2b07f)',f:'round',dec:'✿',r:18}],
 ['i_card','홀로 포토카드','아이돌·연예계','g_idol',{bg:'#f2eefc',cd:'#ffffff',ink:'#2a2240',sub:'#8a80a8',ac:'#a855f7',ac2:'#f3e8ff',ln:'#e9e1fb',ban:'linear-gradient(135deg,#f0abfc,#93c5fd,#fde68a,#f9a8d4)',f:'round',dec:'✦',r:14}]);
const SPECIAL=new Set(['센티넬버스','오메가버스','헌터·게이트','회귀·빙의','수인·이종족','아이돌·연예계']);
const RF=()=>C.gx.rofan;
const wax=(col,ch,sz=46)=>`<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.35),transparent 40%),${col};box-shadow:0 2px 6px rgba(0,0,0,.35),inset 0 0 0 3px rgba(0,0,0,.12);display:grid;place-items:center;color:rgba(255,255,255,.9);font-size:${Math.round(sz*.45)}px">${ch}</div>`;
const orn=t=>`<div style="text-align:center;color:${t.ac};letter-spacing:.5em;font-size:11px">❦ ━━ ${t.dec} ━━ ❦</div>`;
Object.assign(R,{
g_noble:t=>{const g=RF();return `<div style="background:${t.bg};padding:16px;font-family:${FONT.serif};color:${t.ink}">
 <div style="background:${t.cd};border:1px solid ${t.ac};outline:1px solid ${t.ac};outline-offset:-7px;border-radius:${t.r}px;padding:20px 18px;text-align:center">
  <div style="font-size:10px;letter-spacing:.35em;color:${t.sub}">REGISTRY OF NOBILITY</div>
  <div style="font-size:44px;margin:8px 0 2px">${E(g.crest)}</div>
  <div style="font-size:12px;color:${t.ac};letter-spacing:.2em">${E(g.family)} ${E(g.title)}가</div>
  <div style="font-size:26px;font-weight:700;margin:6px 0 2px">${F('name')}</div><div style="font-size:10px;letter-spacing:.3em;color:${t.sub}">${E(C.en)}</div>
  ${orn(t)}
  <div style="text-align:left;margin-top:10px;font-size:12.5px">${[['작위',g.title],['영지',g.domain],['혼약',g.engage],['가훈',g.motto]].map(([a,b],i)=>`<div style="display:flex;gap:10px;padding:6px 0;${i?`border-top:1px solid ${t.ln}`:''}"><span style="width:44px;flex:none;color:${t.ac}">${a}</span><span>${E(b)}</span></div>`).join('')}</div>
  ${gauge(t,'사교계 평판',g.rep,t.ac,t.dk)}
  <div style="font-style:italic;font-size:13.5px;margin-top:10px">“${F('quote')}”</div></div></div>`},
g_invite:t=>{const g=RF();return `<div style="background:${t.bg};padding:18px;font-family:${FONT.serif};color:${t.ink}">
 <div style="background:${t.cd};border-radius:${t.r}px;padding:26px 20px 22px;text-align:center;box-shadow:0 10px 26px rgba(0,0,0,.18);position:relative;border:1px solid ${t.ln}">
  <div style="position:absolute;inset:8px;border:1px solid ${t.ac};border-radius:${Math.max(t.r-4,0)}px;pointer-events:none"></div>
  <div style="font-size:10px;letter-spacing:.4em;color:${t.ac}">INVITATION</div>
  <div style="font-size:12px;color:${t.sub};margin-top:10px">${E(g.family)} ${E(g.title)}가의 이름으로<br>귀하를 정중히 초대합니다</div>
  <div style="font-size:22px;margin:12px 0 2px;font-style:italic">${F('title')}</div>
  ${orn(t)}
  <div style="font-size:12px;color:${t.sub};margin-top:10px">초대한 이</div><div style="font-size:24px;font-weight:700">${F('name')}</div><div style="font-size:10px;letter-spacing:.3em;color:${t.sub}">${E(C.en)}</div>
  <div style="font-size:12.5px;line-height:1.8;margin-top:10px">${F('story')}</div>
  <div style="font-size:11.5px;color:${t.sub};margin-top:8px">장소 · ${E(g.domain)} 겨울 궁 대연회장<br>드레스 코드 · ${E(C.tags.split(/[,，\s]+/).filter(Boolean)[0]||'자유')}</div>
  <div style="display:flex;justify-content:center;margin-top:14px">${wax(t.ac2,g.crest)}</div>
  <div style="font-style:italic;font-size:12.5px;margin-top:8px;color:${t.sub}">“${F('quote')}”</div></div></div>`},
g_decree:t=>{const g=RF();const isC=t.doc==='contract';return `<div style="background:${t.bg};padding:16px;font-family:${FONT.serif};color:${t.ink}">
 <div style="background:${t.cd};padding:22px 20px;border-radius:${t.r}px;box-shadow:inset 0 0 40px rgba(120,90,40,.25),0 6px 18px rgba(0,0,0,.15);position:relative">
  <div style="text-align:center;font-size:20px;font-weight:700;letter-spacing:.3em">${isC?'혼 약 계 약 서':'칙 서'}</div>
  <div style="text-align:center;font-size:10px;letter-spacing:.3em;color:${t.sub};margin-bottom:12px">${isC?'MARRIAGE CONTRACT':'IMPERIAL DECREE'}</div>
  <div style="font-size:12.5px;line-height:1.9">${isC?`${E(g.family)} ${E(g.title)}가의 <b>${F('name')}</b>(이하 '갑')와 상대(이하 '을')는 다음과 같이 약조한다.`:`짐은 ${E(g.family)} ${E(g.title)}가의 <b>${F('name')}</b>에게 ${E(g.domain)}을 맡기노라.`}</div>
  <ol style="font-size:12.5px;line-height:1.85;padding-left:20px;margin:10px 0">${isC?[`혼약 기간은 1년으로 한다.`,`'갑'은 '을'의 사생활에 관여하지 않는다.`,`${E(g.engage)} — 이 사실은 사교계에 비밀로 한다.`,`계약 종료 시 미련을 두지 않는다.`].map(x=>`<li>${x}</li>`).join(''):[`${E(g.title)}의 작위와 ${E(g.domain)}의 통치권을 인정한다.`,`가문의 뜻: ${E(g.motto)}.`,`${F('story')}`].map(x=>`<li>${x}</li>`).join('')}</ol>
  <div style="font-style:italic;font-size:13px;border-left:2px solid ${t.ac};padding-left:10px">“${F('quote')}”</div>
  <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:16px"><div style="font-size:11px;color:${t.sub}">제국력 829년 겨울<br><span style="font-size:18px;color:${t.ink};font-style:italic">${F('name')}</span></div>${wax(t.ac,g.crest,52)}</div></div></div>`},
g_gossip:t=>{const g=RF();return `<div style="background:${t.bg};padding:14px;font-family:${FONT.serif};color:${t.ink}">
 <div style="background:${t.cd};padding:14px 14px 16px;border:1px solid ${t.ln}">
  <div style="display:flex;justify-content:space-between;font-size:9.5px;color:${t.sub};border-bottom:1px solid ${t.ink};padding-bottom:3px"><span>제829호</span><span>사교계의 모든 소식</span><span>은화 2닢</span></div>
  <div style="text-align:center;font-size:26px;font-weight:900;letter-spacing:.08em;margin:6px 0;border-bottom:3px double ${t.ink};padding-bottom:6px">주간 사교계</div>
  <div style="font-size:19px;font-weight:700;line-height:1.3;margin-top:8px">${E(g.family)}가의 ${F('name')}, “${F('quote')}”</div>
  <div style="font-size:11px;color:${t.ac};margin:4px 0 8px">— ${E(g.engage)}, 진실은?</div>
  <div style="display:grid;grid-template-columns:96px 1fr;gap:10px"><div style="height:110px;background:${t.ban};filter:grayscale(.5) sepia(.4);display:grid;place-items:center;font-size:34px">${E(g.crest)}</div><div style="font-size:11.5px;line-height:1.7;text-align:justify">${F('story')} 사교계 평판은 <b>${E(g.rep)}점</b>. 목격담에 따르면 ${E(g.domain)}의 겨울보다 차갑다는 소문이…</div></div>
  <div style="margin-top:8px;border-top:1px solid ${t.ln};padding-top:6px;font-size:10.5px;color:${t.sub}">${C.pf.map(([a,b])=>`${E(a)} ${E(b)}`).join(' · ')}</div></div></div>`},
g_villain:t=>{const g=RF();return `<div style="background:${t.bg};padding:16px;font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;color:${t.ink}">
 <div style="background:${t.cd};box-shadow:${SH(t)};border-radius:${t.r}px;padding:14px">
  <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:10.5px;letter-spacing:.2em;color:${t.ac}">♛ 원작 『${F('title')}』</span><span style="font-size:10px;background:${t.ac};color:#fff;border-radius:999px;padding:1px 8px">빙의 중</span></div>
  <div style="font-family:${FONT.serif};margin-top:8px"><div style="font-size:24px;font-weight:700">${F('name')}</div><div style="font-size:11px;color:${t.sub}">${E(g.family)} ${E(g.title)}가 · ${E(C.en)}</div></div>
  <div style="margin-top:10px;background:${t.ac2};border-radius:${Math.max(t.r-6,0)}px;padding:10px;font-size:12px;line-height:1.75"><div><b>원작 속 역할</b> ${E(g.role)}</div><div><b>혼약</b> ${E(g.engage)}</div><div><b>영지</b> ${E(g.domain)}</div></div>
  ${gauge(t,'사망 플래그',g.flag,'#e11d48',t.dk)}${gauge(t,'사교계 평판',g.rep,t.ac,t.dk)}
  <div style="margin-top:10px;font-size:12px;border:1px dashed ${t.ac};border-radius:8px;padding:8px">※ 원작대로라면 3장에서 처형. 지금 선택지: “${F('quote')}”</div></div></div>`}});
STRU.push(['g_noble','귀족 명부','❖'],['g_invite','초대장','▱'],['g_decree','칙서·계약서','▤'],['g_gossip','사교계 신문','▥'],['g_villain','빙의 상태','♛']);
TH.push(
 ['rf_gold','황금 귀족 명부','로판물','g_noble',{bg:'#14213d',cd:'#1b2b4d',ink:'#f3ead6',sub:'#b9ae92',ac:'#d4af37',ac2:'#263a63',ln:'#33497a',ban:'linear-gradient(135deg,#263a63,#d4af37)',f:'serif',dec:'❖',r:6,dk:1}],
 ['rf_rose','공작가 흑장미','로판물','g_noble',{bg:'#0f0a0c',cd:'#1a1013',ink:'#f1e4e6',sub:'#a8868c',ac:'#9f1239',ac2:'#3a1820',ln:'#3a1f26',ban:'linear-gradient(135deg,#3a0b1a,#9f1239)',f:'serif',dec:'❦',r:4,dk:1}],
 ['rf_ball','무도회 초대장','로판물','g_invite',{bg:'#efe6d6',cd:'#fffaf0',ink:'#3b2f22',sub:'#8a7a63',ac:'#b8923a',ac2:'#9f1d2d',ln:'#e8dcc4',ban:'linear-gradient(135deg,#e8d4a8,#fffaf0)',f:'serif',dec:'✦',r:6}],
 ['rf_moon','달빛 무도회','로판물','g_invite',{bg:'#262447',cd:'#f4f1fb',ink:'#2e2a4f',sub:'#7c76a8',ac:'#8b7fd6',ac2:'#5b4bb0',ln:'#e4def5',ban:'linear-gradient(135deg,#c4b5fd,#f4f1fb)',f:'serif',dec:'☾',r:10}],
 ['rf_decree','황실 칙서','로판물','g_decree',{bg:'#3a2c1d',cd:'#efe0bf',ink:'#3a2a14',sub:'#7d6542',ac:'#8b1a1a',ac2:'#e2cf9f',ln:'#cdb382',ban:'linear-gradient(135deg,#cdb382,#efe0bf)',f:'serif',dec:'♛',r:2}],
 ['rf_contract','혼약 계약서','로판물','g_decree',{bg:'#ead9d9',cd:'#fbf4ee',ink:'#3d1f26',sub:'#8f6b72',ac:'#7a1f33',ac2:'#f1dfe0',ln:'#e3cccd',ban:'linear-gradient(135deg,#e3cccd,#fbf4ee)',f:'serif',dec:'◎',r:4,doc:'contract'}],
 ['rf_news','사교계 소식지','로판물','g_gossip',{bg:'#d8cfbd',cd:'#f3ecdc',ink:'#2a241b',sub:'#776b58',ac:'#8b1a1a',ac2:'#e6dcc6',ln:'#cbbfa6',ban:'linear-gradient(135deg,#a8977b,#e6dcc6)',f:'serif',dec:'§',r:0}],
 ['rf_villain','악녀 빙의','로판물','g_villain',{bg:'#1a1016',cd:'#251720',ink:'#fbe7f0',sub:'#b892a8',ac:'#f472b6',ac2:'#3a2232',ln:'#3d2535',ban:'linear-gradient(135deg,#f472b6,#1a1016)',f:'serif',dec:'♛',r:14,dk:1}]);
SPECIAL.add('로판물');
const PUR={
 profile:{n:'프로필 카드',lab:['PROFILE','STORY'],f:null},
 intro:{n:'인물 소개',lab:['ABOUT','TMI'],f:[['oneline','한 줄 소개','t','인물을 한 줄로 소개해요'],['look','외형','t','머리색 · 눈매 · 키 같은 외형'],['pers','성격','t','성격 키워드 세 가지'],['like','좋아하는 것','t','좋아하는 것'],['hate','싫어하는 것','t','싫어하는 것'],['rel','나와의 관계','t','나와 어떤 사이인지'],['tmi','TMI','a','사소하지만 재미있는 습관이나 비밀을 적어요.']]},
 status:{n:'상태창',lab:['STATUS','NOW'],f:[['place','장소','t','지금 있는 장소'],['time','시간','t','시간'],['outfit','의상','t','입고 있는 옷'],['act','지금 하는 일','t','지금 하는 일'],['love','호감도','g',72],['tension','긴장감','g',40],['inner','속마음','t','속으로 하는 생각'],['scene','상황','a','지금 어떤 상황인지 짧게 적어요.']]},
 relation:{n:'관계도',lab:['RELATIONS','NOTE'],f:[['r1','인물 1','t','인물 이름 — 관계'],['r2','인물 2','t','인물 이름 — 관계'],['r3','인물 3','t','인물 이름 — 관계'],['key','핵심 한마디','t','관계를 한마디로'],['note','관계 요약','a','인물들 사이가 어떤지 짧게 정리해요.']]},
 record:{n:'기록·일지',lab:['RECORD','DIARY'],f:[['date','날짜','t','날짜'],['weather','날씨','t','날씨'],['place','장소','t','장소'],['who','함께한 사람','t','함께한 사람'],['event','오늘의 사건','t','오늘 있었던 일'],['feel','한 줄 감상','t','한 줄 감상'],['body','일지','a','오늘 있었던 일을 일기처럼 적어요.']]}};
const TYN={t:'글자',a:'긴 글',g:'게이지',tg:'태그'};
const CATS=['전체','특수물 전체',...[...new Set(TH.map(t=>t[2]))]];
const clone=o=>JSON.parse(JSON.stringify(o));
/* 처음엔 칸을 비워 두고, 비어 있는 칸은 예시 글로 미리보기를 채워요 (입력하면 바로 바뀜) */
const EXB={"name": "캐릭터 이름", "en": "CHARACTER NAME", "tags": "#키워드, #분위기", "title": "제목이나 시리즈 이름", "quote": "대표 대사 한 줄", "story": "인물을 소개하는 짧은 글을 적어요. 성격이나 배경, 나와의 관계를 담으면 좋아요."},EXPF={"나이": "00세", "직업": "직업 · 소속", "성격": "성격 키워드"},EXGX={"sentinel": {"ability": "능력 이름", "center": "소속 센터"}, "omega": {"scent": "향 · 향 · 향", "cycle": "다음 주기", "supp": "억제제 상태"}, "hunter": {"cls": "클래스", "gate": "대표 기록", "skill": "대표 스킬", "guild": "소속 길드"}, "regress": {"point": "돌아온 시점", "goal": "이번 회차 목표", "know": "혼자만 아는 비밀"}, "beast": {"species": "종족", "form": "변신 상태", "trait": "종족 특징", "ears": "동물"}, "idol": {"agency": "소속사", "pos": "포지션", "fandom": "팬덤 이름", "debut": "데뷔일", "group": "그룹 이름"}, "rofan": {"family": "가문 이름", "crest": "문장", "domain": "영지 이름", "engage": "혼약 상태", "role": "원작 속 역할", "motto": "가훈 한 줄"}};
const OLD_B={"name": "윤서준", "en": "YOON SEOJUN", "tags": "#오피스, #무뚝뚝", "title": "우리의 계절", "quote": "아직 안 갔어?", "story": "야근이 일상인 팀장. 늘 마지막까지 남아 있는 당신이 자꾸 신경 쓰인다."},OLD_PF=["29세", "마케팅 2팀 팀장", "무뚝뚝하지만 다정함"],OLD_F={"intro": {"oneline": "차가워 보이지만 제일 오래 남는 사람", "look": "검은 머리, 날카로운 눈매, 186cm", "pers": "무뚝뚝 · 책임감 · 은근한 다정함", "like": "블랙커피, 조용한 새벽", "hate": "거짓말, 단 음식", "rel": "같은 팀 사수와 신입", "tmi": "회식에선 늘 먼저 계산한다. 고양이를 은근히 무서워한다."}, "status": {"place": "사무실", "time": "밤 11:20", "outfit": "풀어 헤친 넥타이", "act": "서류 정리 중", "inner": "…왜 자꾸 신경 쓰이지", "scene": "모두 퇴근한 사무실, 둘만 남았다."}, "relation": {"r1": "한서윤 — 짝사랑 상대", "r2": "강민재 — 동기이자 라이벌", "r3": "최팀장 — 껄끄러운 상사", "key": "셋 다 서로를 오해하고 있다", "note": "셋 사이에 묘한 긴장이 흐른다. 누구도 먼저 말하지 않는다."}, "record": {"date": "12월 8일 (월)", "weather": "눈", "place": "회사 옥상", "who": "한서윤", "event": "처음으로 이름을 불렀다", "feel": "생각보다 떨렸다", "body": "퇴근길에 눈이 내렸다. 우산 하나를 같이 썼다."}},OLD_GX={"sentinel": {"ability": "염동력 · 공간 왜곡", "center": "서울 중앙 센터 1팀"}, "omega": {"scent": "젖은 삼나무 · 위스키 · 담배", "cycle": "러트 예정 · 3주 후", "supp": "억제제 복용 중"}, "hunter": {"cls": "암살자", "gate": "S급 게이트 3회 클리어", "skill": "그림자 이동 · 은신", "guild": "무명 길드"}, "regress": {"point": "원작 1부 시작 1년 전", "goal": "주인공의 죽음 막기", "know": "원작 결말을 아는 사람"}, "beast": {"species": "늑대 수인", "form": "귀와 꼬리만 남김", "trait": "달 밝은 밤 예민해짐", "ears": "늑대"}, "idol": {"agency": "STAR ENT.", "pos": "메인보컬 · 리더", "fandom": "세라", "debut": "2021.04.29", "group": "LUMINA"}, "rofan": {"family": "에르하르트", "crest": "독수리", "domain": "북부 설원령", "engage": "황녀와 정략 혼약 중", "role": "원작 남주의 정적", "motto": "검은 늘 북쪽을 향한다"}};
const exOf=(v,e)=>String(v??'').trim()?v:e;
function defaults(){const PD={};Object.entries(PUR).forEach(([k,v])=>{if(v.f)PD[k]=Object.fromEntries(v.f.map(x=>[x[0],x[2]==='g'?x[3]:'']))});
  return {pur:'profile',base:{name:'',en:'',tags:'',title:'',quote:'',story:'',pf:[['나이',''],['직업',''],['성격','']]},PD,XT:{intro:[],status:[['체력','g',85]],relation:[],record:[]},gx:clone(DEF_GX)}}
function fix(S){const d=defaults();S=S&&typeof S==='object'?S:d;S.pur=PUR[S.pur]?S.pur:'profile';S.base=Object.assign(d.base,S.base||{});if(!Array.isArray(S.base.pf))S.base.pf=[];
  Object.keys(OLD_B).forEach(k=>{if(S.base[k]===OLD_B[k])S.base[k]=''});S.base.pf.forEach(r=>{if(OLD_PF.includes(r[1]))r[1]=''});
  if(S.PD)Object.keys(OLD_F).forEach(p=>{const o=S.PD[p];if(o)Object.keys(OLD_F[p]).forEach(k=>{if(o[k]===OLD_F[p][k])o[k]=''})});
  if(S.gx)Object.keys(OLD_GX).forEach(g=>{const o=S.gx[g];if(o)Object.keys(OLD_GX[g]).forEach(k=>{if(o[k]===OLD_GX[g][k])o[k]=''})});
  S.PD=S.PD||{};Object.keys(d.PD).forEach(k=>{S.PD[k]=Object.assign(d.PD[k],S.PD[k]||{})});S.XT=S.XT||{};Object.keys(d.XT).forEach(k=>{if(!Array.isArray(S.XT[k]))S.XT[k]=d.XT[k]});
  S.gx=S.gx||{};Object.keys(DEF_GX).forEach(k=>{S.gx[k]=Object.assign(clone(DEF_GX[k]),S.gx[k]||{})});return S}
function compose(S,slots){const b0=S.base,pur=S.pur,d0=S.PD[pur]||{};L=PUR[pur].lab;
  const b=Object.assign({},b0);Object.keys(EXB).forEach(k=>b[k]=exOf(b0[k],EXB[k]));b.pf=(b0.pf||[]).map(([a,v])=>[a,exOf(v,EXPF[String(a).trim()]||'')]);
  const d=Object.assign({},d0);(PUR[pur].f||[]).forEach(x=>{if(x[2]!=='g')d[x[0]]=exOf(d0[x[0]],x[3])});
  const gx={};Object.keys(S.gx||{}).forEach(g=>{gx[g]=Object.assign({},S.gx[g]);Object.keys(EXGX[g]||{}).forEach(k=>gx[g][k]=exOf(S.gx[g][k],EXGX[g][k]))});
  C={name:b.name,en:b.en,tags:b.tags,gx,title:'',quote:'',story:'',pf:[]};
  if(pur==='profile')Object.assign(C,{title:b.title,quote:b.quote,pf:b.pf.map(x=>x.slice()),story:b.story});
  if(pur==='intro')Object.assign(C,{title:'인물 소개',quote:d.oneline,pf:[['외형',d.look],['성격',d.pers],['좋아함',d.like],['싫어함',d.hate],['관계',d.rel]],story:d.tmi});
  if(pur==='status')Object.assign(C,{title:`${d.place} · ${d.time}`,quote:d.inner,pf:[['의상',d.outfit],['행동',d.act],['호감도',d.love+'%'],['긴장감',d.tension+'%']],story:d.scene});
  if(pur==='relation')Object.assign(C,{title:'관계도',quote:d.key,pf:['r1','r2','r3'].map(k=>{const [a,...r]=String(d[k]||'').split(/\s*[—-]\s*/);return [a||'',r.join(' - ')]}).filter(x=>x[0].trim()),story:d.note});
  if(pur==='record')Object.assign(C,{title:`${d.date} · ${d.weather}`,quote:d.feel,pf:[['장소',d.place],['함께',d.who],['사건',d.event]],story:d.body});
  C.pf=C.pf.filter(x=>String(x[1]??'').trim()&&x[1]!=='%').concat((S.XT[pur]||[]).filter(x=>String(x[2]).trim()).map(([l,ty,v])=>[l,ty==='g'?v+'%':ty==='tg'?String(v).split(/[,，]/).map(z=>z.trim()).filter(Boolean).map(z=>'#'+z.replace(/^#/,'')).join(' '):v]));
  if(slots){const fl=k=>{const m=QMAP[pur]&&QMAP[pur][k];if(!m)return null;if(m[0]==='B')return {quote:'대사',story:'이야기',title:'제목'}[m[1]];const f=(PUR[pur].f||[]).find(x=>x[0]===m[1]);return f?f[1]:null};const lab={name:'이름',title:fl('title')||'제목',quote:fl('quote')||'한마디',story:fl('story')||'내용'};['name','title','quote','story'].forEach(k=>{if(String(C[k]).trim())C[k]=`[${lab[k]}: ${C[k]}]`});C.pf=C.pf.map(([a,v])=>[a,`[${a}: ${v}]`])}
  return C}
const themeObj=id=>{const x=TH.find(t=>t[0]===id)||TH[0];return Object.assign({id:x[0],n:x[1],cat:x[2],st:x[3]},x[4])};
function render(id,st,S,slots){const t=themeObj(id);compose(fix(S),slots);const s=st&&R[st]?st:t.st;return R[s](t)}
function fullHtml(id,st,S){const t=themeObj(id);S=fix(S);const body=render(id,st,S);const data={v:1,theme:t.id,struct:st&&R[st]?st:t.st,state:S};const fc=(typeof window!=="undefined"&&window.SCRAP_COMMON&&window.SCRAP_COMMON.font)?window.SCRAP_COMMON.font:null;const fhead=fc?fc.headHtml(fc.current(),false):'<link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" rel="stylesheet">';const fstyle=(fc&&fc.selected())?'<style>body,body *{font-family:'+fc.stack(fc.selected())+'!important}</style>':'';
  return `<!DOCTYPE html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${E(S.base.name)} · ${E(t.n)}</title>${fhead}<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&family=Nanum+Myeongjo:wght@400;700&family=Gaegu:wght@400;700&family=Jua&display=swap" rel="stylesheet">${fstyle}<style>body{margin:0;background:${t.bg}}</style></head><body><div style="max-width:420px;margin:0 auto">${body}</div>\n<script type="application/json" id="scrap-data">${JSON.stringify(data).replace(/</g,'\\u003c')}<\/script>\n</body></html>`}
function parseData(html){const m=/<script[^>]*id=["']scrap-data["'][^>]*>([\s\S]*?)<\/script>/i.exec(String(html||''));if(!m)return null;try{const d=JSON.parse(m[1]);if(!d||!d.state)return null;d.state=fix(d.state);if(!TH.find(t=>t[0]===d.theme))d.theme=TH[0][0];return d}catch(e){return null}}
function widgetHtml(id,st,S){return render(id,st,S,true).replace(/<span data-f="[^"]*">([\s\S]*?)<\/span>/g,'$1').replace(/ data-f="[^"]*"/g,'')}
/* 바로 고치기: 어느 칸을 어디에 저장할지 */
const QMAP={profile:{quote:['B','quote'],story:['B','story'],title:['B','title']},intro:{quote:['P','oneline'],story:['P','tmi']},status:{quote:['P','inner'],story:['P','scene']},relation:{quote:['P','key'],story:['P','note']},record:{quote:['P','feel'],story:['P','body']}};
function canEdit(S,f){return f==='name'||!!(QMAP[S.pur]&&QMAP[S.pur][f])}
function applyEdit(S,f,text){if(f==='name'){S.base.name=text;return true}const m=QMAP[S.pur]&&QMAP[S.pur][f];if(!m)return false;if(m[0]==='B')S.base[m[1]]=text;else S.PD[S.pur][m[1]]=text;return true}
const FONTN={sans:'고딕(Pretendard)',serif:'명조(Nanum Myeongjo)',mono:'고정폭·타자기',hand:'손글씨(Gaegu)',round:'둥근 글씨(Jua)'};
function themePrompt(id){const t=themeObj(id);const sn=(STRU.find(x=>x[0]===t.st)||[0,''])[1];
  return `“${t.n}”(${t.cat}) 느낌으로: ${t.dk?'어두운':'밝은'} 화면, 배경 ${t.bg}, 카드 ${t.cd}, 글자 ${t.ink}, 보조 글자 ${t.sub}, 포인트 ${t.ac}·${t.ac2}, 선 ${t.ln}, 모서리 ${t.r}px, 제목 글꼴 ${FONTN[t.f]||t.f}, 장식 기호 ${t.dec}, 배너는 ${t.ban}. 구성은 ${sn} 형태를 참고하되 내용에 맞게 새로 짜 줘`}


/* ---------- 공용 부품: 테마 줄 · 내용 칸 ---------- */
function css(){if(typeof document==='undefined'||document.getElementById('ak-css'))return;const st=document.createElement('style');st.id='ak-css';st.textContent=`
.ak-row{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:thin}
.ak-th{flex:none;width:108px;border:1.5px solid var(--line2,#e2e2e5);border-radius:12px;background:var(--card,#fff);padding:0;overflow:hidden;text-align:left;cursor:pointer;color:inherit}
.ak-th[aria-pressed="true"]{border-color:var(--ink,#18181b);box-shadow:0 0 0 1px var(--ink,#18181b)}
.ak-tv{height:96px;overflow:hidden;position:relative;background:#e8e6ee}
.ak-tv>div{position:absolute;left:0;top:0;width:360px;transform:scale(.3);transform-origin:0 0;pointer-events:none}
.ak-none .ak-tv{display:grid;place-items:center;font-size:22px;color:var(--sub,#71717a);background:var(--soft,#f4f4f5)}
.ak-th span{display:block;font-size:11.5px;padding:5px 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ak-th small{display:block;font-size:10px;color:var(--sub,#71717a);padding:0 7px 5px;margin-top:-4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ak-f{display:flex;flex-direction:column;gap:4px;margin-bottom:9px}
.ak-f label{font-size:12px;font-weight:700;color:var(--sub,#71717a);display:flex;justify-content:space-between}
.ak-f input,.ak-f textarea,.ak-f select{border:1px solid var(--line2,#e2e2e5);border-radius:9px;padding:7px 9px;font-size:13px;background:var(--card,#fff);color:inherit;width:100%;font-family:inherit}
.ak-f textarea{min-height:58px;resize:vertical}
.ak-f input[type=range]{padding:0;accent-color:var(--ink,#18181b)}
.ak-pf{display:grid;grid-template-columns:78px 1fr 28px;gap:6px;margin-bottom:6px}
.ak-pf input{border:1px solid var(--line2,#e2e2e5);border-radius:8px;padding:6px 8px;font-size:12.5px;background:var(--card,#fff);color:inherit}
.ak-pf button,.ak-xt .xb button{border:1px solid var(--line2,#e2e2e5);background:var(--card,#fff);border-radius:7px;color:inherit;cursor:pointer}
.ak-xt{display:grid;grid-template-columns:1fr 82px;gap:5px;margin-bottom:8px;padding:7px;border:1px solid var(--line,#ececee);border-radius:10px;background:var(--soft,#f4f4f5)}
.ak-xt>input:nth-of-type(2),.ak-xt>textarea,.ak-xt>input[type=range]{grid-column:1/-1}
.ak-xt input,.ak-xt select,.ak-xt textarea{border:1px solid var(--line2,#e2e2e5);border-radius:8px;padding:5px 7px;font-size:12.5px;background:var(--card,#fff);color:inherit;font-family:inherit}
.ak-xt .xb{grid-column:1/-1;display:flex;gap:4px;justify-content:flex-end}
.ak-xt .xb button{width:28px;height:26px;font-size:12px}
.ak-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.ak-chip{height:30px;padding:0 11px;border-radius:999px;border:1px solid var(--line2,#e2e2e5);background:var(--card,#fff);font-size:12px;color:inherit;cursor:pointer;white-space:nowrap}
.ak-chip[aria-pressed="true"]{background:var(--ink,#18181b);color:var(--card,#fff);border-color:var(--ink,#18181b);font-weight:700}
.ak-btn{border:1px solid var(--line2,#e2e2e5);background:var(--card,#fff);border-radius:9px;padding:6px 10px;font-size:12px;color:inherit;cursor:pointer}
.ak-sec{font-size:12.5px;font-weight:700;margin:12px 0 8px;padding-top:10px;border-top:1px dashed var(--line2,#e2e2e5)}
`;document.head.appendChild(st)}
function arcPrefs(){try{const o=JSON.parse(localStorage.getItem('archive-v1')||'null')||{};return {fav:Array.isArray(o.fav)?o.fav:[],recent:Array.isArray(o.recent)?o.recent:[],S:o.S?fix(o.S):null}}catch(e){return {fav:[],recent:[],S:null}}}
function themeOrder(first){const p=arcPrefs();const ids=TH.map(x=>x[0]);const out=[];[first,...p.fav,...p.recent,...ids].forEach(i=>{if(i&&ids.includes(i)&&!out.includes(i))out.push(i)});return {list:out,fav:p.fav}}
function themeRow(sel,S,opt){css();opt=opt||{};const {list,fav}=themeOrder(opt.first||sel);S=S||defaults();
  return `<div class="ak-row" role="group" aria-label="아카이브 테마"><button type="button" class="ak-th ak-none" data-akth="" aria-pressed="${!sel}"><div class="ak-tv">AI</div><span>AI에게 맡기기</span><small>디자인 참고 없음</small></button>${list.slice(0,opt.limit||60).map(id=>{const t=themeObj(id);return `<button type="button" class="ak-th" data-akth="${id}" aria-pressed="${sel===id}" title="${E(t.n)} · ${E(t.cat)}"><div class="ak-tv"><div>${render(id,null,S)}</div></div><span>${fav.includes(id)?'★ ':''}${E(t.n)}</span><small>${E(t.cat)}</small></button>`}).join('')}</div>`}
const GXOF={g_sentinel:'sentinel',g_omega:'omega',g_hunter:'hunter',g_regress:'regress',g_beast:'beast',g_idol:'idol',g_noble:'rofan',g_invite:'rofan',g_decree:'rofan',g_gossip:'rofan',g_villain:'rofan'};
function formHtml(S,opt){css();opt=opt||{};const b=S.base,pur=S.pur,P=PUR[pur],d=S.PD[pur];
  let h=`<div class="ak-chips">${Object.entries(PUR).map(([k,v])=>`<button type="button" class="ak-chip" data-akpur="${k}" aria-pressed="${pur===k}">${v.n}</button>`).join('')}</div>`;
  h+=`<div class="ak-f"><label>이름</label><input data-akk="name" value="${E(b.name)}" placeholder="${E(EXB.name)}"></div><div class="ak-f"><label>영문 이름</label><input data-akk="en" value="${E(b.en)}" placeholder="${E(EXB.en)}"></div><div class="ak-f"><label>해시태그 <span style="font-weight:400">쉼표로</span></label><input data-akk="tags" value="${E(b.tags)}" placeholder="${E(EXB.tags)}"></div>`;
  if(pur==='profile'){h+=`<div class="ak-f"><label>제목</label><input data-akk="title" value="${E(b.title)}" placeholder="${E(EXB.title)}"></div><div class="ak-f"><label>대사</label><input data-akk="quote" value="${E(b.quote)}" placeholder="${E(EXB.quote)}"></div><div class="ak-f"><label>프로필 항목</label>${b.pf.map(([a,v],i)=>`<div class="ak-pf"><input value="${E(a)}" data-akpa="${i}" aria-label="항목 이름"><input value="${E(v)}" data-akpb="${i}" aria-label="항목 내용" placeholder="${E(EXPF[String(a).trim()]||'내용')}"><button type="button" data-akpdel="${i}" aria-label="빼기">✕</button></div>`).join('')}<button type="button" class="ak-btn" data-akpadd>+ 항목 추가</button></div><div class="ak-f"><label>이야기</label><textarea data-akk="story" placeholder="${E(EXB.story)}">${E(b.story)}</textarea></div>`}
  else{h+=P.f.map(([k,l,ty,ex])=>`<div class="ak-f"><label>${l}${ty==='g'?`<b data-akgv="${k}">${d[k]}%</b>`:''}</label>${ty==='a'?`<textarea data-akp="${k}" placeholder="${E(ex)}">${E(d[k])}</textarea>`:ty==='g'?`<input type="range" min="0" max="100" value="${+d[k]||0}" data-akp="${k}">`:`<input value="${E(d[k])}" data-akp="${k}" placeholder="${E(ex)}">`}</div>`).join('');
    const L2=S.XT[pur]||[];h+=`<div class="ak-sec">＋ 내가 추가한 항목</div>${L2.map(([l,ty,v],i)=>`<div class="ak-xt"><input value="${E(l)}" data-akxl="${i}" aria-label="항목 이름"><select data-akxty="${i}" aria-label="종류">${Object.entries(TYN).map(([k,n])=>`<option value="${k}" ${ty===k?'selected':''}>${n}</option>`).join('')}</select>${ty==='g'?`<input type="range" min="0" max="100" value="${+v||0}" data-akxv="${i}">`:ty==='a'?`<textarea data-akxv="${i}">${E(v)}</textarea>`:`<input value="${E(v)}" data-akxv="${i}" placeholder="${ty==='tg'?'쉼표로 여러 개':'내용'}">`}<span class="xb"><button type="button" data-akxm="${i}|-1" aria-label="위로">↑</button><button type="button" data-akxm="${i}|1" aria-label="아래로">↓</button><button type="button" data-akxd="${i}" aria-label="빼기">✕</button></span></div>`).join('')}<div class="ak-chips"><button type="button" class="ak-btn" data-akxadd="t">+ 글자</button><button type="button" class="ak-btn" data-akxadd="g">+ 게이지</button><button type="button" class="ak-btn" data-akxadd="tg">+ 태그</button><button type="button" class="ak-btn" data-akxadd="a">+ 긴 글</button></div>`}
  const gk=opt.struct&&GXOF[opt.struct];
  if(gk){const G=GX.find(x=>x[0]===gk);const g=S.gx[gk];h+=`<div class="ak-sec">${G[1]} 항목</div>`+G[2].map(([f,l,o])=>`<div class="ak-f"><label>${l}</label>${Array.isArray(o)?`<select data-akgk="${gk}" data-akgf="${f}">${o.map(v=>`<option ${g[f]===v?'selected':''}>${v}</option>`).join('')}</select>`:o==='r'?`<input type="range" min="0" max="100" value="${E(g[f])}" data-akgk="${gk}" data-akgf="${f}">`:`<input ${o==='n'?'type="number"':''} value="${E(g[f])}" data-akgk="${gk}" data-akgf="${f}" placeholder="${E((EXGX[gk]||{})[f]||'')}">`}</div>`).join('')}
  return h}
/* 내용 칸 이벤트: change(S, redraw) — redraw true면 칸을 다시 그려야 함 */
function bindForm(box,getS,onChange,getStruct){
  const re=()=>{box.innerHTML=formHtml(getS(),{struct:getStruct&&getStruct()})};
  box.addEventListener('input',e=>{const t=e.target,S=getS(),pur=S.pur,ds=t.dataset;
    if(ds.akk)S.base[ds.akk]=t.value;else if(ds.akpa!==undefined)S.base.pf[+ds.akpa][0]=t.value;else if(ds.akpb!==undefined)S.base.pf[+ds.akpb][1]=t.value;
    else if(ds.akp){S.PD[pur][ds.akp]=t.type==='range'?+t.value:t.value;const gv=box.querySelector(`[data-akgv="${ds.akp}"]`);if(gv)gv.textContent=t.value+'%'}
    else if(ds.akxl!==undefined)S.XT[pur][+ds.akxl][0]=t.value;else if(ds.akxv!==undefined)S.XT[pur][+ds.akxv][2]=t.type==='range'?+t.value:t.value;
    else if(ds.akgk&&t.tagName!=='SELECT')S.gx[ds.akgk][ds.akgf]=t.type==='range'||t.type==='number'?+t.value:t.value;else return;onChange(false)});
  box.addEventListener('change',e=>{const t=e.target,S=getS(),ds=t.dataset;
    if(ds.akxty!==undefined){const it=S.XT[S.pur][+ds.akxty];it[1]=t.value;if(t.value==='g')it[2]=50;else if(typeof it[2]==='number')it[2]='';re();onChange(true)}
    else if(ds.akgk&&t.tagName==='SELECT'){S.gx[ds.akgk][ds.akgf]=t.value;if(ds.akgf==='sg'){const g=S.gx.omega;if(/오메가/.test(t.value))g.cycle=String(g.cycle).replace('러트','히트');else if(/알파/.test(t.value))g.cycle=String(g.cycle).replace('히트','러트');re()}onChange(true)}});
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const ds=b.dataset,S=getS(),pur=S.pur;
    if(ds.akpur){S.pur=ds.akpur}else if(ds.akpadd!==undefined){S.base.pf.push(['항목','내용'])}else if(ds.akpdel!==undefined){S.base.pf.splice(+ds.akpdel,1)}
    else if(ds.akxadd){S.XT[pur].push([{t:'새 항목',g:'수치',tg:'키워드',a:'메모'}[ds.akxadd],ds.akxadd,ds.akxadd==='g'?50:''])}
    else if(ds.akxm){const [i,d]=ds.akxm.split('|').map(Number);const a=S.XT[pur],j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]]}
    else if(ds.akxd!==undefined){S.XT[pur].splice(+ds.akxd,1)}else return;re();onChange(true)});
  re();return re}

window.SCRAP_ARCHIVE={EXB,EXPF,EXGX,themeRow,formHtml,bindForm,arcPrefs,GXOF,TH,STRU,PUR,TYN,GX,SPECIAL,CATS,FONT,E,themeObj,defaults,fix,compose,render,fullHtml,parseData,widgetHtml,canEdit,applyEdit,themePrompt};
})();
