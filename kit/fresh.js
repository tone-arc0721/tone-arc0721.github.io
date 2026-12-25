/* 스크랩 · 새 창으로 열면 첫 화면에서 시작
   - 같은 창(탭)에서 새로고침하거나 다시 들어오면 하던 그대로예요.
   - 창을 닫았다가 새로 열면 작업 중이던 내용은 비우고 첫 화면으로 시작해요.
   - 비운 내용은 지우지 않고 따로 옮겨 두고, 화면 아래 '이어서 하기'로 되살릴 수 있어요.
   - 보관함·즐겨찾기·저장한 목록처럼 모아 둔 자료는 그대로 둬요.
   이 파일은 각 페이지 <head> 맨 앞에서, 페이지가 저장된 내용을 읽기 전에 실행돼야 해요. */
(function(){
  var seg=(location.pathname.split('/').filter(Boolean).slice(-1)[0]||'').replace(/\.html$/,'');
  if(seg==='index')seg=(location.pathname.split('/').filter(Boolean).slice(-2)[0]||'');
  var PAGE={log:1,persona:1,archive:1,html:1,widget:1,profile:1}[seg]?seg:null;
  if(!PAGE)return;
  var LS=window.localStorage,SS=window.sessionStorage,LAST='scrap-last-work:'+PAGE;
  var get=function(k){try{return JSON.parse(LS.getItem(k)||'null')}catch(e){return null}};
  var put=function(k,v){try{LS.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
  var str=function(v){return typeof v==='string'&&v.trim()!==''};
  var anyText=function(o,skip){if(!o||typeof o!=='object')return false;for(var k in o){if(skip&&skip.indexOf(k)>=0)continue;var v=o[k];if(str(v))return true;if(v&&typeof v==='object'&&anyText(v))return true}return false};
  var fresh=false;
  try{if(!SS.getItem('scrap-fresh:'+PAGE)){SS.setItem('scrap-fresh:'+PAGE,'1');fresh=true}}catch(e){}
  if(fresh){try{
    if(PAGE==='log'){var o=get('log-v1');if(o){o.tab='shelf';o.cur=null;o.open=null;put('log-v1',o)}}
    else if(PAGE==='persona'){LS.removeItem('persona-page')}
    else if(PAGE==='archive'){var a=get('archive-v1');if(a){var S=a.S,has=S&&S.base&&(anyText(S.base,['pf'])||(S.base.pf||[]).some(function(r){return str(r&&r[1])})||anyText(S.PD));if(has)put(LAST,{S:S,at:Date.now()});delete a.S;a.cat='전체';a.view='all';a.q='';put('archive-v1',a)}}
    else if(PAGE==='html'){var h=get('html-viewer-v1');if(h){if(str(h.code))put(LAST,{code:h.code,at:Date.now()});h.code='';h.pane='code';put('html-viewer-v1',h)}}
    else if(PAGE==='widget'){var w=LS.getItem('widget-v1');if(w){var wo=null;try{wo=JSON.parse(w)}catch(e){}if(wo&&(str(wo.code)||str(wo.memo)||str(wo.wish))){LS.setItem(LAST,w)}LS.removeItem('widget-v1')}}
    else if(PAGE==='profile'){var p=LS.getItem('profile-v1');if(p){var po=null;try{po=JSON.parse(p)}catch(e){}if(po&&(str(po.name)||str(po.handle)||str(po.bio)||str(po.hd)||str(po.av)||(po.acct||[]).some(function(r){return str(r&&r.v)})||(po.cards||[]).some(function(c){return str(c&&c.t)||str(c&&c.img)}))){LS.setItem(LAST,p)}LS.removeItem('profile-v1')}}
  }catch(e){}}
  /* 지난 작업 되살리기: 페이지가 닫히며 지금 상태를 저장해 버리지 않게, 다시 열릴 때 맨 먼저 되살려요 */
  function applyRestore(){try{var L=LS.getItem(LAST);if(!L)return;
      if(PAGE==='archive'){var a=get('archive-v1')||{};a.S=JSON.parse(L).S;put('archive-v1',a)}
      else if(PAGE==='html'){var h=get('html-viewer-v1')||{};h.code=JSON.parse(L).code||'';put('html-viewer-v1',h)}
      else if(PAGE==='widget')LS.setItem('widget-v1',L);
      else if(PAGE==='profile')LS.setItem('profile-v1',L);
      LS.removeItem(LAST)}catch(e){}}
  try{if(LS.getItem('scrap-restore:'+PAGE)){LS.removeItem('scrap-restore:'+PAGE);applyRestore()}}catch(e){}
  function restore(){try{LS.setItem('scrap-restore:'+PAGE,'1')}catch(e){}location.reload()}
  function bar(){if(!PAGE||!LS.getItem(LAST))return;if(document.getElementById('scFreshBar'))return;
    var b=document.createElement('div');b.id='scFreshBar';b.setAttribute('role','status');
    var mo=document.documentElement.classList.contains('L-mo')||innerWidth<700;b.style.cssText='position:fixed;left:50%;bottom:calc('+(mo?88:16)+'px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9000;display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;border-radius:999px;background:#1d1d1f;color:#fff;font:600 13px/1.2 Pretendard,"Noto Sans KR",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.18);max-width:calc(100vw - 24px)';
    b.innerHTML='<span style="white-space:nowrap">지난 작업이 남아 있어요</span><button type="button" data-go style="border:0;border-radius:999px;padding:7px 12px;background:#fff;color:#1d1d1f;font:inherit;cursor:pointer;white-space:nowrap">이어서 하기</button><button type="button" data-x aria-label="닫기" style="border:0;background:none;color:#fff;opacity:.7;font:inherit;cursor:pointer;padding:6px 8px">✕</button>';
    b.addEventListener('click',function(e){if(e.target.closest('[data-go]'))restore();else if(e.target.closest('[data-x]'))b.remove()});
    document.body.appendChild(b)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(bar,600)});else setTimeout(bar,600);
})();
