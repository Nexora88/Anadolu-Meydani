# Anadolu Meydanı

**Trakya'dan Anadolu'ya Ortak Sesimiz.**

Türküleri, yöresel kültürü ve memleketlerden insanları ortak bir dijital meydanda buluşturmayı hedefleyen bağımsız internet radyosu ve topluluk platformu.

## İlk sürüm

Next.js 14, TypeScript ve Tailwind CSS ile hazırlanan mobil uyumlu başlangıç arayüzü:

- Radyo ana sayfası ve henüz bağlanmamış yayın oynatıcı alanı
- Örnek yayın akışı
- Tarayıcı içinde çalışan geçici sohbet demosu
- PWA manifest başlangıcı
- Firebase yapılandırması için .env örneği
- GitHub Actions kalite kontrol iş akışı

**Şeffaflık:** Bu sürüm gerçek radyo yayını yapmaz. Sohbet mesajları sunucuya kaydedilmez ve sayfa yenilenince silinir. Dinleyici sayısı canlı ölçüm değildir; program saatleri örnek plandır.

## Yerel geliştirme

Node.js 20 LTS önerilir.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Uygulama: http://localhost:3000

```bash
npm run lint
npm run typecheck
npm run build
```

## Yol haritası

1. Arayüz, erişilebilirlik, CI ve temel testler.
2. Firebase Authentication + Realtime Database ile kalıcı, gerçek zamanlı sohbet.
3. Sunucu tarafında doğrulanan admin rolleri, moderasyon, şarkı istekleri ve duyurular.
4. Gerçek yayın kaynağı ve AutoDJ (Icecast + Liquidsoap veya yönetilen yayın hizmeti).
5. Lisans/izin kayıtları, yayın kataloğu, program planlayıcı ve dinleyici ölçümü.
6. PWA kurulumu ve mobil cihaz testleri.

## 7/24 yayın ve telif

Gerçek 7/24 yayın için sürekli çalışan bir yayın kaynağı gerekir; yalnızca açık bir tarayıcı sekmesine veya Firebase zamanlayıcısına güvenilmez. Yayına alınacak her kayıt için eser, hak sahibi, kaynak, lisans/izin kapsamı ve kanıtı saklanmalıdır. Bir parçanın internette bulunması veya gömülü oynatılabilmesi bağımsız radyo yayını için otomatik izin anlamına gelmez.

## Güvenlik

- Gizli anahtarlar ve Firebase Admin kimlik bilgileri depoya commit edilmez.
- Admin yetkisi yalnızca arayüzdeki bir butonla korunmaz; sunucu tarafında doğrulanır.
- Sohbet için hız sınırı, mesaj doğrulama, raporlama ve moderasyon gerekir.
- Lisans kanıtı olmayan müzik yayına alınmaz.

## Marka renkleri

- Gece mavisi: `#0F172A`
- Türk kırmızısı: `#E11D48`
- Anadolu altını: `#F59E0B`

## Lisans

Kod MIT Lisansı ile sunulur. Bu lisans, projeye eklenecek müzik, görsel veya üçüncü taraf içeriklerin haklarını kapsamaz.
