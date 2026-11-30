// Speichert die App am Handy, damit sie auch ohne Internet funktioniert.
// Nach jeder Änderung an der App die Versionsnummer erhöhen, damit die Handys die neue Fassung laden.
const VERSION = "morgenrunde-12";
const FILES = [
  "./",
  "app.js",
  "content.js",
  "exercises.js",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "icons/arm_down.png",
  "icons/arm_side.png",
  "icons/arm_up.png",
  "icons/chest.png",
  "icons/clap.png",
  "icons/edge.png",
  "icons/finger1.png",
  "icons/finger2.png",
  "icons/finger3.png",
  "icons/finger4.png",
  "icons/fist.png",
  "icons/fist_fwd.png",
  "icons/hand.png",
  "icons/hand_fwd.png",
  "icons/thigh.png",
  "index.html",
  "manifest.json",
  "videos/blatt1.mp4",
  "videos/blatt2.mp4",
  "videos/blatt3.mp4",
  "videos/blatt4.mp4",
  "videos/blatt5.mp4",
  "videos/blatt6.mp4",
  "videos/blatt7.mp4",
  "videos/blatt8.mp4",
  "videos/daumen.mp4",
  "videos/daumentipp.mp4",
  "videos/flach.mp4",
  "videos/hase.mp4",
  "videos/kopfbauch.mp4",
  "videos/lo.mp4",
  "videos/nase_ohr.mp4",
  "videos/seite.mp4",
  "videos/ueberkreuz.mp4",
  "videos/zeigeklein.mp4",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
