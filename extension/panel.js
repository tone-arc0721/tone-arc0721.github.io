// 옆 칸: 발췌 사이트가 준비되면, 보낸 글을 넘겨줘요.
const ORIGIN = "https://tone-arc0721.github.io";
const frame = document.getElementById("app");
let ready = false;

async function flush() {
  if (!ready) return;
  const { pending } = await chrome.storage.session.get("pending");
  if (!pending || !pending.text) return;
  await chrome.storage.session.remove("pending");
  frame.contentWindow.postMessage({ scrapExt: "text", text: pending.text, mode: pending.mode }, ORIGIN);
}

window.addEventListener("message", (e) => {
  if (e.origin !== ORIGIN || e.source !== frame.contentWindow) return;
  if (e.data && e.data.scrapExt === "ready") { ready = true; flush(); }
});

// 사이트가 먼저 준비 신호를 놓쳤을 때를 대비해 한 번 더 물어봐요
frame.addEventListener("load", () => {
  try { frame.contentWindow.postMessage({ scrapExt: "ping" }, ORIGIN); } catch (e) {}
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "session" && changes.pending && changes.pending.newValue) flush();
});
