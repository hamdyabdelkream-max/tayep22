var C='tayeb22new-v1';
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./ver.json'])}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==C&&k.indexOf('tayeb22new-')===0}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req,{cache:'reload'}).then(function(res){
      var cl=res.clone();caches.open(C).then(function(c){c.put('./index.html',cl)});return res;
    }).catch(function(){return caches.match('./index.html')}));
    return;
  }
  e.respondWith(caches.match(req).then(function(r){return r||fetch(req).then(function(res){
    var cl=res.clone();caches.open(C).then(function(c){c.put(req,cl)});return res;
  })}));
});
