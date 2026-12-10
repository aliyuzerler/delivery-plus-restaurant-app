# Restoran uygulaması — UI / E2E testleri (Maestro)

Gerçek UI otomasyonu: Maestro uygulamanın kendi ekranlarını Chromium'da kullanır; hiçbir şey taklit
edilmez (mock'lanmaz). Backend, `delivery-plus` deposundan belirleyici veri yüklü izole E2E yığınıdır;
müşteri ve sürücü uygulaması setleriyle paylaşılır.

```text
seed:e2e (belirleyici veri) → E2E yığını (gateway :3100, kendi DB/Redis/Kafka/S3 birimleri)
  → uygulama web derlemesi (EXPO_PUBLIC_API_BASE_URL=http://localhost:3100), :8085'te sunulur
  → Maestro (Chromium, 1280×1400) → UI eylemleri + doğrulamalar → e2e/.artifacts/ içinde JUnit + ekran görüntüleri
```

Portlar, müşteri (web 8083, kontrol 8090) ve sürücü (8084, 8091) çalıştırıcılarından farklıdır; böylece
üç set tek makinede çalışabilir. Gateway geliştirmede 8085'ten gelen tarayıcı isteklerine izin verir
(delivery-plus #124).

## Yerelde çalıştırma

Ön koşullar: Docker, Node 22, Java 17+ ve Maestro CLI (`maestro --version`, 2.11+).

```bash
# 1. Backend E2E ortamı (../delivery-plus içinde)
npm run e2e:env:reset     # down → up (taze birimler) → seed:e2e

# 2. UI testleri (bu depoda)
npm run e2e:smoke -- --build --headless
npm run e2e:all -- --headless
```

`--build` her zaman `--clear` ile dışa aktarır: ısınmış bir Metro önbelleği, daha önce gömülmüş bir
`EXPO_PUBLIC_API_BASE_URL`'i tutabilir. Setler sıfırlama olmadan yeniden çalıştırılabilir: her akış
kendi siparişini oluşturur.

**Oturumlar (#34).** `session` seti, 60 saniyelik erişim belirteçleriyle altı dakika oturumda kalır, sonra çıkış yapar. Kısa belirteçlerle başlatılmış bir yığın ister, aksi halde çalışmayı reddeder:

```bash
JWT_EXPIRES_IN=60s npm run e2e:env:up   # ../delivery-plus içinde (veya auth-service'i yeniden başlatın)
npm run e2e:session -- --headless
```

**E-posta doğrulama (#38).** `verification` seti, doğrulanmamış bir sahibi e-posta kodu ekranı üzerinden
oturum açtırır (sahipler bu uygulamada kaydolmaz). auth-service'in doğrulama istemesini gerektirir
(backend #252), aksi halde çalışmayı reddeder. Çalıştırıcı her kodu test e-posta göndericisinden okur
(Redis `test:email:<adres>`):

```bash
EMAIL_VERIFICATION_REQUIRED=true npm run e2e:env:up   # ../delivery-plus içinde (veya auth-service'i yeniden başlatın)
npm run e2e:verification -- --headless
```

## Setler

| Set | Akışlar | CI'da çalışır |
| --- | --- | --- |
| `smoke` | sahip oturum açar → QA Kitchen (açık) gösterilir → yeni ödenmiş bir sipariş, toplamı ve *Hazırlamaya başla* eylemiyle "Yeni siparişler"dedir · Menü sekmesi: QA Fries → *Tükendi* (herkese açık menüden denetlenir) → geri; restoran → *Meşgul* (herkese açık restorandan denetlenir) → *Açık* · **kayıt akışı (#28):** yeni bir sahip kaydolur → sihirbaz (ayrıntılar, konum; fotoğraflar atlanır) → inceleme adımı eksik menüyü listeler → gerçek menü editörü (Açık denetimi henüz sunulmaz) → bir kategori ve bir ürün → gönder → "incelemede" → API üzerinden onaylanır → *Açık* (herkese açık restorandan denetlenir) | her PR |
| `session` | **60 saniyelik erişim belirteçleri:** altı dakika oturumda kalır, panoyu her belirteç bitiminde yeniden yükler (beş yenileme) · çıkış → oturum açma ekranı ve yeniden yükleme çıkış kalmaya devam eder | her PR ve gecelik, ana setten sonra, auth-service `JWT_EXPIRES_IN=60s` ile yeniden başlatılmış |
| `verification` | **e-posta doğrulama açık:** doğrulanmamış sahip oturum açar → kod ekranı → dakika içinde Yeniden gönder reddedilir (429, geri sayım yeniden başlar) → sonra yeni kod → doğrula → oturum aç → "Restoranınızı kurun" (henüz restoran yok) | her PR ve gecelik, session setinden sonra, auth-service `EMAIL_VERIFICATION_REQUIRED=true` ile yeniden başlatılmış |
| `business` | boşta sürücü yok → yeni ödenmiş bir sipariş → *Hazırlamaya başla* → "Mutfakta" → *Teslim almaya hazır* → "Teslim almaya hazır" (başka eylem yok) → otomatik görevlendirme teslimatı oluşturdu | gecelik / elle |

## Test verisi (`npm run seed:e2e` kaynaklı)

| Hesap | Rol | Kullanım |
| --- | --- | --- |
| `qa.restaurant@delivery-plus.test` | RESTAURANT_OWNER | uygulamaya oturum açar; QA Kitchen'ın (OPEN) sahibi. QA Night Cafe'nin (CLOSED) kendi sahibi vardır: `qa.restaurant2@…`; sahip başına bir restoran (backend #208) |
| `qa.customer@delivery-plus.test` | CUSTOMER | siparişleri verir (vekil) |
| `qa.driver@delivery-plus.test` | DRIVER | iş akışı düzeltmesiyle çevrimdışı yapılır, sonra geri koyulur |

Yüklenmiş siparişler (S1-S4) asla değiştirilmez: müşteri uygulamasının akışları onlara dayanır.

## Akışlar, uygulamanın yapamadığı şeylerle nasıl etkileşir

`e2e/scripts/run.mjs` `:8092` üzerinde küçük bir kontrol sunucusu çalıştırır. Akışlar ona
`runScript: ../../scripts/control.js` ile şunlar için çağrı yapar:

- `scenario/order-confirmed`: gerçek gateway üzerinden **müşteri** olarak davranmak (sepet → sipariş →
  ödeme); böylece taze bir CONFIRMED sipariş panoya ulaşır. Müşteri tarafını müşteri uygulaması kendi
  setinde kapsar.
- `driver/offline` (düzeltme): boşta sürücü olmadığından, akış panoyu denetlerken hazır bir sipariş
  "Teslim almaya hazır" olarak kalır ve bir saniye içinde ilerlemez.

- `order/assert-dispatched` (doğrulama, müşteri olarak salt-okunur): sipariş hazırdır ve delivery-service
  teslimatını oluşturmuştur. Hiçbir şey teslimat oluşturmaz veya atamaz.

- `verify/fries-sold-out`, `verify/kitchen-busy` (salt-okunur, herkese açık okumalar): sahibin müsaitlik
  değişiklikleri sunucuya ulaşmıştır.
- `onboarding/new-owner`, `onboarding/find` (salt-okunur): taze bir sahip adresi ve restoran adı, sonra
  editör için yeni restoranın ilk kategorisi.
- `onboarding/approve`: `onboarding.review` yetkisiyle **personel** olarak davranmak (yığının süper
  admini) ve sahibin onaylayamadığını denetledikten sonra tam gönderimi onaylamak. Admin konsolu
  Production 3 ile gelir.
- `onboarding/assert-open` (doğrulama, herkese açık okumalar): onaylanmış restoran AÇIK ve listelenmiştir.
  `onboarding/close` sonra kapatır; böylece QA Kitchen'ın siparişlerini hiç almaz.

Setten sonra çalıştırıcı, QA Kitchen'ı verinin müsaitliğiyle AÇIK duruma geri koyar (QA Soup tükenmiş,
gerisi müsait) ve QA sürücüsünü verinin bıraktığı duruma (çevrimiçi, boşta) geri koyar; onu bekleyen bir
teslimat sonraki taramada atanır ve bitirilir. Akışlar arasında yalnızca E2E Redis'indeki
`ratelimit:*` anahtarlarını temizler.

## Seçiciler

Kontroller aynı değerle `testID` ve `nativeID` taşır (paylaşılan UI bileşenlerine bakın). Maestro'nun
`id:` eşlemesi web'de HTML `id`'ye yapılır. Metin seçicileri düzenli ifadedir: `$`, `.`, `?`
karakterlerini kaçırın.

Ana kimlikler: `restaurant-heading`, `restaurant-status`, `restaurant-select-<restaurantId>`,
`lane-<STATUS>`, `order-<id>`, `order-<id>-status`, `order-<id>-total`,
`order-<id>-start-preparing`, `order-<id>-ready-for-pickup`, `orders-refresh`, `sign-out`, `tab-orders`, `tab-menu`,
`restaurant-availability`, `restaurant-status-<OPEN|BUSY|CLOSED>`, `item-<id>-availability`, `item-<id>-toggle`.
Kayıt akışı (#28): `login-register`, `register-<full-name|email|phone|password|submit>`, `application-status`,
`application-status-badge`, `onboarding-start`, `onboarding-continue`, `onboarding-step-<details|location|photos|menu|review>`,
`onboarding-tab-<step>`, `onboarding-<name|legal-name|registration|tax-card|phone|cuisine|description|address|latitude|longitude>`,
`onboarding-next`, `onboarding-back`, `onboarding-open-menu`, `onboarding-missing-<requirement>`, `onboarding-ready`, `onboarding-submit`.
