// 스크랩 · 발췌 — 드래그한 글을 옆 칸의 발췌 사이트로 보내요.
chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: "scrap-append", title: "스크랩으로 보내기 (덧붙이기)", contexts: ["selection"] });
    chrome.contextMenus.create({ id: "scrap-new", title: "스크랩으로 보내기 (새로 시작)", contexts: ["selection"] });
    chrome.contextMenus.create({ id: "scrap-open", title: "스크랩 옆 칸 열기", contexts: ["page", "action"] });
  });
});

// 줄바꿈이 살아 있는 선택 글 가져오기 (안 되면 메뉴가 준 글 사용)
async function readSelection(tabId, fallback) {
  try {
    const [res] = await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      func: () => String(window.getSelection ? window.getSelection() : "")
    }).then(list => [list.map(r => r.result || "").sort((a, b) => b.length - a.length)[0] || ""]);
    if (res && res.trim()) return res;
  } catch (e) { /* 크롬 내부 페이지 등에서는 막혀요 */ }
  return fallback || "";
}

async function send(tab, mode, fallbackText) {
  const text = await readSelection(tab.id, fallbackText);
  if (!text.trim()) return;
  await chrome.storage.session.set({ pending: { text, mode, at: Date.now() } });
}

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!tab) return;
  // 옆 칸 열기는 클릭 직후에 바로 해야 해요
  chrome.sidePanel.open({ windowId: tab.windowId }).catch(() => {});
  if (info.menuItemId === "scrap-open") return;
  send(tab, info.menuItemId === "scrap-new" ? "new" : "append", info.selectionText);
});

chrome.commands.onCommand.addListener((command, tab) => {
  if (command !== "send-selection" || !tab) return;
  chrome.sidePanel.open({ windowId: tab.windowId }).catch(() => {});
  send(tab, "append", "");
});
