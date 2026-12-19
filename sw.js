/* 스크랩 서비스워커 — 홈 화면 앱 · 오프라인 열기
   - 같은 사이트 파일: 인터넷이 되면 항상 새로 받아 오고(강력 새로고침 필요 없음), 끊기면 저장해 둔 것으로 열어요.
   - 글꼴·도구(CDN): 한 번 받으면 저장해 두고 써요.
   - Firebase 같은 데이터 요청은 건드리지 않아요. */
const V = "scrap-v2-soft-saas";
const CORE = ["./","index.html","excerpt.html","log/","persona/","html/","widget/","archive/","profile/",
  "kit/common-kit.js","kit/style-kit.js","kit/archive-kit.js","manifest.webmanifest","icon.svg","icon-192.png","favicon-32.png"];
const CDN = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|www\.gstatic\.com\/firebasejs)\//;
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(new Request(u, {cache: "reload"})).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== V + "-cdn").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    if (u.search && /[?&](u|s|i)=/.test(u.search) && r.mode !== "navigate") return;
    e.respondWith(
      fetch(r, {cache: "no-cache"}).then(res => {
        if (res && res.ok && res.type === "basic") { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
        return res;
      }).catch(() => caches.match(r, {ignoreSearch: r.mode === "navigate"}).then(m => m || (r.mode === "navigate" ? caches.match("index.html") : Response.error())))
    );
    return;
  }
  if (CDN.test(r.url)) {
    e.respondWith(caches.open(V + "-cdn").then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone()); return res; }))));
  }
});
