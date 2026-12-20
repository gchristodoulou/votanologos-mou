// Δημιουργεί το service worker με όλα τα αρχεία του build (λειτουργία offline)
import { readdirSync, statSync, writeFileSync } from "fs";
import { join, relative } from "path";
const dist = "dist";
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(dist).map((p) => "./" + relative(dist, p).split("\\").join("/")).filter((p) => !["./sw.js", "./_headers"].includes(p));
const version = "votanologos-" + Date.now();
const sw = `const CACHE = "${version}";
const ASSETS = ${JSON.stringify(["./", ...files], null, 2)};
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put("./", copy)); return r; }).catch(() => caches.match("./")));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })));
});
self.addEventListener("notificationclick", (e) => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: "window" }).then((cs) => cs.length ? cs[0].focus() : self.clients.openWindow("./"))); });
`;
writeFileSync(join(dist, "sw.js"), sw);
console.log("sw.js:", files.length + 1, "αρχεία στην cache");
