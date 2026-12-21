// 스크랩 · 발췌 — 드래그한 글을 옆 칸(또는 작은 창)의 발췌 사이트로 보내요.
const HAS_PANEL = !!(chrome.sidePanel && chrome.sidePanel.open);
let popupId = null;

chrome.runtime.onInstalled.addListener(() => {
  if (HAS_PANEL && chrome.sidePanel.setPanelBehavior) chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: "scrap-append", title: "스크랩으로 보내기 (덧붙이기)", contexts: ["selection"] });
    chrome.contextMenus.create({ id: "scrap-new", title: "스크랩으로 보내기 (새로 시작)", contexts: ["selection"] });
    chrome.contextMenus.create({ id: "scrap-open", title: "스크랩 열기", contexts: ["page", "action"] });
  });
});

// 옆 칸을 못 쓰는 브라우저(웨일 등)는 작은 창으로 열어요
async function openUI(tab) {
  if (HAS_PANEL) { try { await chrome.sidePanel.open({ windowId: tab.windowId }); return; } catch (e) {} }
  if (popupId !== null) { try { await chrome.windows.update(popupId, { focused: true }); return; } catch (e) { popupId = null; } }
  const w = await chrome.windows.create({ url: chrome.runtime.getURL("panel.html"), type: "popup", width: 460, height: 900 });
  popupId = w.id;
}
chrome.windows.onRemoved.addListener(id => { if (id === popupId) popupId = null; });
if (!HAS_PANEL) chrome.action.onClicked.addListener(tab => openUI(tab));

// 줄바꿈이 살아 있는 선택 글 가져오기 (안 되면 메뉴가 준 글 사용)
async function readSelection(tabId, fallback) {
  try {
    const list = await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, func: () => String(window.getSelection ? window.getSelection() : "") });
    const best = list.map(r => r.result || "").sort((a, b) => b.length - a.length)[0] || "";
    if (best.trim()) return best;
  } catch (e) { /* 브라우저 내부 페이지 등에서는 막혀요 */ }
  return fallback || "";
}
async function send(tab, mode, fallbackText) {
  const text = await readSelection(tab.id, fallbackText);
  if (!text.trim()) return;
  await chrome.storage.local.set({ pending: { text, mode, at: Date.now() } });
}

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!tab) return;
  openUI(tab); // 클릭 직후에 바로 열어야 해요
  if (info.menuItemId === "scrap-open") return;
  send(tab, info.menuItemId === "scrap-new" ? "new" : "append", info.selectionText);
});
chrome.commands.onCommand.addListener((command, tab) => {
  if (command !== "send-selection" || !tab) return;
  openUI(tab);
  send(tab, "append", "");
});
