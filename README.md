# Ercan Öğretmen Eğitim Platformu

React + Vite ile hazırlanmış, hesap gerektirmeyen başlangıç sürümü.

## Yerel çalıştırma
1. Bilgisayarında Node.js LTS kur.
2. Bu klasörde terminal aç.
3. `npm install`
4. `npm run dev`

## Cloudflare Pages yayınlama
1. Projeyi GitHub'da yeni bir repository'ye yükle.
2. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. GitHub hesabını bağla ve bu repository'yi seç.
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Deploy.

## Notlar
- Öğrenci hesabı veya sunucu/veritabanı gerektirmez.
- İlk sürümde örnek soru bankaları ve çalışan çoktan seçmeli mini oyunlar bulunur.
- Video, PDF ve yeni oyunlar daha sonra içerik olarak eklenebilir.
- Öğrenci puanları sunucuya kaydedilmez; oyun oturumu içinde hesaplanır.
- Özel domaini Cloudflare Pages projesi oluşturulduktan sonra Custom domains bölümünden ekleyin.
