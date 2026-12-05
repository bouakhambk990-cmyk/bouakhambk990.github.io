// BK Easy service worker — ຈຳເປັນເພື່ອຕິດຕັ້ງເປັນແອັບ. ບໍ່ເກັບ cache ຂໍ້ມູນ (ໃຫ້ຄິດໄລ່/ສົ່ງ Sheet ໃຊ້ຂໍ້ມູນສົດສະເໝີ)
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){});
