# Piksel Blok Dükkanı

Statik site: `index.html` (görseller içine gömülü) + `stock.json` (stok).

## Ayarlar
`index.html` içinde şu satırı bul ve doldur:
`const API="BURAYA_WORKER_URL"` (Cloudflare Worker adresi; kurulum için `worker.js` dosyasına bak)

## Stok güncelleme
Sayfanın altındaki ADMİN > şifre > stokları ayarla > KAYDET. `stock.json` iner;
depodaki `stock.json` ile değiştirip commit et. (Admin şifresi: Blok-7391, değiştirmek için
index.html içindeki PH hash değerini yeni şifrenin SHA-256 değeriyle değiştir.)

## GitHub Pages
Depo > Settings > Pages > Deploy from a branch > main / (root) > Save.
