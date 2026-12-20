/* 내 앱 모음 서비스 워커: 페이지를 폰에 저장해 두어 앱처럼 설치되고 빨리 열려요.
   html은 먼저 인터넷에서 받고, 안 되면 저장된 것을 써요. 그림은 저장된 것을 먼저 써요. */
const CACHE = "pinkbox-v4";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/fridge.png", "./icons/recipe.png", "./icons/aichat.png", "./icons/writenote.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const save = (res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
  if (/\.(png|webp|jpg|svg|webmanifest)$/i.test(new URL(req.url).pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(save)));
  } else {
    e.respondWith(fetch(req).then(save).catch(() => caches.match(req).then((hit) => hit || caches.match("./"))));
  }
});
