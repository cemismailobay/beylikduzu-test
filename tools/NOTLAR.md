# Notlar (bilgi amaçlı, kural değil)

Önceki bilgisayardaki Claude oturumlarından kalan arka plan bilgisi. Zorunlu değil; o anki duruma göre farklı karar verilebilir.

## Çalışma şekli (şimdiye kadar böyleydi)
- Konuşma Türkçe ve samimi ("kanka/aga").
- İşler önce `beylikduzu-test` reposunda yapıldı (https://cemismailobay.github.io/beylikduzu-test/), doğrudan `main`'e, PR açmadan.
- Ana `beylikduzu` reposuna sadece kullanıcı "ana repoya at" deyince taşındı. 2026-12-14'te ilk kez yapıldı: önce iki repoda `yedek-*-<tarih>` dalı, sonra test `main`'i ana `main`'e fast-forward (force push yok).
- Her yayında `index.html` içindeki `game.js?v=` sürümü artırıldı (önbellek yüzünden).
- Kullanıcı "tartışıyoruz / hemen yapma" derse sadece konuşuldu, kod yazılmadı.
- Oyun hem telefonda hem PC'de oynanıyor; performans ikisine de uygun olmalı.
- Kullanıcı ekran görüntüsüyle hata bildiriyor; değişiklikten sonra oyunu açıp ekran görüntüsüyle kontrol etmek işe yaradı.
- CC0 model/doku kaynakları araştırılıp seçilebilir; emin olunmayan şeylerde kullanıcıya soruldu.
- Bulut kayıtları (para, işletme, araba) test ve ana sitede ortak.

## Kalıcı test tarayıcısı (drv.js)
Oyunu bir kez yükler, sonra komut alır; her test için yeniden yüklemekten çok daha hızlı.
```
cd tools && npm install && npx playwright install chromium   # ilk kurulum
./srv.sh                                   # oyun :8080 (ya da BASE=https://.../beylikduzu-test/ ile canlı site)
node drv.js &                              # W=1280 H=640, T=1 (telefon/dokunmatik), DPR=2, QL=orta|yuksek, CHROME=/yol/chrome
curl -s -X POST localhost:9123/ev -d 'return g.me.x'          # JS çalıştır (g = window.__game)
curl -s -X POST "localhost:9123/shot?f=$PWD/a.png"            # ekran görüntüsü
curl -s -X POST "localhost:9123/key?k=KeyW&ms=500"            # tuş basılı tut
curl -s localhost:9123/log                                    # sayfa hataları
OUT=$PWD ./incar.sh sedan foto         # araca bin, içeriden foto
OUT=$PWD ./aer.sh -652 -2265 foto 60   # havadan foto
```
- Test hesabının bulut kaydı yerel silahları ezer; silah denemek için `g.gun.w = 1` doğrudan verilebilir.
- Fotoğraf modu silahı gizler.

## Bekleyen / konuşulan fikirler
- Kokpit yenileme (Egea/CLA tarzı göstergeler): `?kokpit=2` arkasında yapıp yan yana fotoğrafla onay almak konuşuldu, gerçek marka logosu yok.
- Polis/aranma sistemi, taksi işi, yarışlar, radyo, yağmur önerildi.
- Rampa / araba yerçekimi ayarı konuşuldu, yapılmadı.
- Aksesuar ve para harcama yerleri (kullanıcı istedi, daha konuşulmadı).
- Showroom (`#show`) ve işletme (`#bizp`) panellerinin sadeleştirilmesi.
