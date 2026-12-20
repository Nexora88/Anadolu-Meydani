# Anadolu Meydanı

**Trakya'dan Anadolu'ya Ortak Sesimiz.**

Türküleri, yöresel kültürü ve memleketlerden insanları ortak bir dijital meydanda buluşturmayı hedefleyen bağımsız internet radyosu ve topluluk platformu.

## Uygulama durumu

- Next.js 14, TypeScript ve Tailwind CSS tabanlı mobil arayüz.
- Firebase Authentication e-posta/şifre hesap akışı.
- Firebase Realtime Database üzerinden kalıcı, gerçek zamanlı sohbet.
- Şarkı isteği gönderimi ve admin onay/red kuyruğu.
- Firebase Realtime Database güvenlik kuralları.
- Admin yetkisi, yalnızca Firebase Admin SDK ile atanan doğrulanmış `admin: true` custom claim üzerinden verilir.
- Icecast/Liquidsoap yayın motoru henüz kurulmadı; oynatıcı canlı yayın yapmıyor.

## Firebase yapılandırması

Bu depo `anadolu-meydani` Firebase projesinin Web App yapılandırmasıyla bağlandı. Realtime Database bölgesi `europe-west1` olarak ayarlı. Email/Password sağlayıcısı kullanıcı tarafından etkinleştirildi. Uygulamanın istemci yapılandırması `src/lib/firebase.ts` içinde ve `.env.example` dosyasında bulunur; istenirse aynı değerler yerel `.env.local` dosyasına veya hosting ortam değişkenlerine taşınabilir.

Firebase'in Spark (ücretsiz) planıyla başlamak mümkündür. Kota ve ürün koşulları değişebileceği için dağıtımdan önce Firebase'in güncel plan/kota ekranını kontrol edin. Bu repo otomatik olarak ücretli plana geçiş yapmaz.

1. [Firebase Realtime Database Rules](https://console.firebase.google.com/project/anadolu-meydani/database/anadolu-meydani-default-rtdb/rules) sayfasını açın.
2. `database.rules.json` dosyasının içeriğini Rules alanına yapıştırıp **Publish** seçin. Bu adım tamamlanmadan gerçek kullanıcı verisiyle uygulamayı açmayın.
3. Hosting kullanırken `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_DATABASE_URL`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID` ve `NEXT_PUBLIC_FIREBASE_APP_ID` değerlerini ortam değişkenlerine ekleyin.
4. Yerel geliştirme için `.env.example` dosyasını `.env.local` olarak kopyalayın ve değerleri girin. `.env.local` dosyasını Git'e commit etmeyin.

Web yapılandırma değerleri istemci uygulamasında görünür; erişim güvenliği Realtime Database kurallarıyla sağlanır. Admin SDK servis hesabı anahtarı hiçbir zaman istemciye veya depoya eklenmemelidir.

Firebase CLI ile kuralları yayımlamak isterseniz:

```dotenv
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_DATABASE_URL=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

6. Realtime Database > Rules bölümüne `database.rules.json` içeriğini yayımlayın. Firebase CLI ile:

```bash
npm install
npx firebase-tools login
npx firebase-tools use anadolu-meydani
npx firebase-tools deploy --only database
```

7. Uygulamayı başlatın:

```bash
npm run dev
```

## İlk admin hesabını güvenli biçimde tanımlama

Kayıt olan normal kullanıcılar admin olamaz. İlk admini güvenilir yerel makinede Firebase Admin SDK ile atayın:

1. Firebase Console > Project settings > Service accounts bölümünden özel anahtar üretin. Bu JSON'u depoya koymayın; güvenli bir yerel konumda saklayın.
2. Yerel terminalde:

```bash
export FIREBASE_PROJECT_ID="your-project-id"
export GOOGLE_APPLICATION_CREDENTIALS="/secure/path/service-account.json"
node scripts/set-admin-claim.mjs "FIREBASE_AUTH_UID"
```

3. Firebase Authentication kullanıcı listesinden UID'yi alın. Kullanıcı oturumu kapatıp tekrar açmalıdır; yeni ID token admin claim'ini taşır.
4. Servis hesabı anahtarını paylaşmayın, commit etmeyin ve gereksizse Firebase Console'dan iptal edin.

## Veri ve moderasyon

- Mesajlar yalnızca oturum açmış kullanıcılara okunur.
- Kullanıcı yalnızca kendi UID'siyle yeni mesaj/istek oluşturabilir.
- Mesaj uzunluğu ve alan sınırları Realtime Database kurallarında doğrulanır.
- Mesaj silme ve istek durumunu değiştirme admin custom claim gerektirir.
- Şarkı istekleri yalnızca admin tarafından okunur; kullanıcılar diğer kullanıcıların isteklerini göremez.
- Bu ilk sürümde otomatik spam/ban sistemi, raporlama kuyruğu ve App Check entegrasyonu henüz yoktur. Herkese açmadan önce bunlar eklenmelidir.
- Kullanıcı rumuzu ve memleket etiketi kişisel veri olarak değerlendirilmelidir; gerçek ad/konum zorunlu tutulmaz.

## Ücretsiz müzik arşivi

Ana sayfadaki ilk seçki Free Music Archive üzerindeki HoliznaCC0 sanatçı kataloğundan alınan üç CC0 1.0 eser kaydını gösterir: Peaceful Drift, Into The Mist ve Saturation. Eser sayfaları kaynak ve lisans kanıtı olarak listelenmiştir. CC0 lisansı kopyalama, dağıtma ve herkese açık icra için geniş izin verir; yine de her indirilen dosyanın kendi eser sayfasındaki lisansını ayrıca doğrulayın. FMA, ücretsiz erişimin her eserin koşulsuz kullanım hakkı anlamına gelmediğini açıkça belirtir.

**Önemli:** Bu sürümde eserlerin MP3 dosyaları henüz repoya veya Firebase Storage'a yüklenmemiştir. Sayfadaki bağlantılar orijinal eser/kaynak sayfalarını açar. Dosyaları yayın sunucusuna almadan önce orijinal indirme dosyası, eser sayfası, lisans URL'si, sanatçı adı ve SHA-256 özeti `music-manifest.json` benzeri bir kayıtla saklanmalıdır. CC BY gibi atıf isteyen lisanslarda sanatçı, eser, kaynak ve lisans bilgisi yayın sırasında görünür/duyulur biçimde sunulmalıdır.

## Gerçek 7/24 radyo

Firebase sohbet ve hesap altyapısıdır; sürekli yayın sunucusu değildir. Gerçek yayın için ayrı bir sürekli çalışan Icecast + Liquidsoap sunucusu veya yönetilen yayın hizmeti gerekir. Ücretsiz katmanlar genellikle kesintisiz yayın garantisi vermez; sunucu seçimi yapmadan önce kaynak, bant genişliği, uyku politikası ve kota kontrol edilmelidir. Ücretsiz bir always-on sunucu doğrulanmadan yayın aktif gösterilmeyecektir.

Yayına alınacak her eser için hak sahibi, kaynak, lisans/izin kapsamı ve kanıtı kaydedilmelidir. İnternette bulunması veya gömülü oynatılabilmesi bağımsız radyo yayını için otomatik izin anlamına gelmez.

## Yerel geliştirme

Node.js 20 LTS önerilir.

```bash
npm install
npm run lint
npm run typecheck
npm run build
```

## Marka renkleri

- Gece mavisi: `#0F172A`
- Türk kırmızısı: `#E11D48`
- Anadolu altını: `#F59E0B`

## Lisans

Kod MIT Lisansı ile sunulur. Bu lisans, projeye eklenecek müzik, görsel veya üçüncü taraf içeriklerin haklarını kapsamaz.
