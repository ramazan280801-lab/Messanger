self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('push',e=>{const d=e.data?e.data.json():{};
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>!d.test&&w.some(c=>c.visibilityState==='visible')?0:self.registration.showNotification(d.title||'Мессенджер',{body:d.body||'',icon:'icon-192.png',tag:d.tag,renotify:!!d.tag,vibrate:[200,100,200]})))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>w.length?w[0].focus():clients.openWindow('./')))});
