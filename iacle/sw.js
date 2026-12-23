/* Change this version whenever releasing a new set of app files. */
const PREFIX = "cl-calculator-" + self.registration.scope + "-";
const CACHE = PREFIX + "v0.9.7";
const ASSETS = [
  "./",
  "./index.html",
  "./corneal-astigmatism.html",
  "./axial-length.html",
  "./rigid-lens-simulator.html",
  "./soft-toric-simulator.html",
  "./oxygen-transmissibility.html",
  "./soft-lens-geometry.html",
  "./about.html",
  "./manifest.webmanifest",
  "../sag.css",
  "../sag.js",
  "../drape.js",
  "../sag-calculations.js",
  "../oxygen.css",
  "../oxygen.js",
  "../oxygen-calculations.js",
  "../toric.css",
  "../toric.js",
  "../toric-calculations.js",
  "../styles.css",
  "../app.js",
  "../vertex.js",
  "../vertex.css",
  "../calculations.js",
  "../axial-length.js",
  "../pwa.js",
  "../test-yourself.js",
  "../OpenSans-Regular.ttf",
  "../OpenSans-Semibold.ttf",
  "../OpenSans-Bold.ttf",
  "../iacle-assets/alcon.png",
  "../iacle-assets/bausch-lomb.png",
  "../iacle-assets/coopervision.png",
  "../iacle-assets/icon-180.png",
  "../iacle-assets/icon-192.png",
  "../iacle-assets/icon-512.png",
  "../iacle-assets/icon-maskable.png",
  "../iacle-assets/johnson-johnson.png",
  "../iacle-assets/localisation.js",
  "../iacle-assets/logo.png",
  "../iacle-assets/menicon.png",
  "../iacle-assets/ophtecs.png",
  "../iacle-assets/seed.png",
  "../iacle-assets/theme.css"
];
const scope = self.registration.scope;
const urls = new Set(ASSETS.map(path=>new URL(path,scope).href));
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(new URL(path,scope),{cache:"reload"})))));
  // Do not activate mid-session; old pages and scripts stay compatible.
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  if(url.origin!==new URL(scope).origin)return;
  url.hash="";url.search="";
  if(!urls.has(url.href))return;
  event.respondWith(caches.open(CACHE).then(async cache=>{
    const saved=await cache.match(url.href);
    return saved||fetch(event.request);
  }));
});
