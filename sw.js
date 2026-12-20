/* SSI 自由潛水挑戰賽計分工具：離線快取
   改版時把 VERSION 改成和 index.html 頁尾一樣的版本，舊快取會自動清掉。
   主頁面「有網路先拿新版、拿不到（或 3 秒沒回應）才用快取」，所以平常重開就是新版；
   圖示與 manifest 先用快取。 */
var VERSION = 'v6-2026-12-20';
var CACHE = 'ssi-score-' + VERSION;
var CORE = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){
      return c.addAll(CORE.map(function(u){ return new Request(u, { cache:'reload' }); }));
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){
        return k.indexOf('ssi-score-') === 0 && k !== CACHE;
      }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

function isPage(req){
  if (req.mode === 'navigate') return true;
  var p = new URL(req.url).pathname;
  return /\/$/.test(p) || /\/index\.html$/.test(p);
}

function pageFromNetwork(req){
  return new Promise(function(resolve, reject){
    var done = false;
    var timer = setTimeout(function(){ if (!done){ done = true; reject(new Error('timeout')); } }, 3000);
    fetch(req, { cache:'no-cache' }).then(function(res){
      if (res && res.ok){
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put('./index.html', copy); });
      }
      if (!done){
        done = true; clearTimeout(timer);
        if (res && res.ok) resolve(res); else reject(new Error('status ' + (res && res.status)));
      }
    }, function(err){
      if (!done){ done = true; clearTimeout(timer); reject(err); }
    });
  });
}

self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  if (isPage(req)){
    e.respondWith(pageFromNetwork(req).catch(function(){
      return caches.match('./index.html').then(function(hit){
        return hit || caches.match('./') || fetch(req);
      });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function(hit){
    return hit || fetch(req).then(function(res){
      if (res && res.ok){
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(req, copy); });
      }
      return res;
    });
  }));
});
