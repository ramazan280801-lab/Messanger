self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('push',e=>{const d=e.data?e.data.json():{},call=d.body==='📞 Вам звонят';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>{if(!d.test&&w.some(c=>c.visibilityState==='visible'))return;
  return self.registration.showNotification(d.title||'Мессенджер',{body:call?'📞 Входящий звонок…':d.body,icon:'icon-192.png',tag:d.tag,renotify:!!d.tag,
   requireInteraction:call,vibrate:call?[800,300,800,300,800,300,800]:[200,100,200],actions:call?[{action:'answer',title:'✅ Ответить'},{action:'decline',title:'❌ Отклонить'}]:[]})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const a=e.action;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>{if(!w.length)return clients.openWindow(a?'./?act='+a:'./');if(a)w[0].postMessage(a);return w[0].focus()}))});
