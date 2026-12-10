<p align="center">
  <img src="./identity/app-icon.png" alt="Delivery Plus uygulama simgesi" width="72">
  &nbsp;&nbsp;
  <img src="./identity/delivery-plus-logo.png" alt="Delivery Plus" width="300">
</p>

<h1 align="center">Delivery Plus Restoran Uygulaması</h1>

<p align="center">Mutfak siparişlerini, menü müsaitliğini ve restoran durumunu tek bir panelden yönetin.</p>

<p align="center">
  <strong>DELIVERY PLUS</strong>
  &nbsp; × &nbsp;
  <a href="https://expo.dev"><img src="https://img.shields.io/badge/Expo-57-000020?logo=expo&logoColor=white" alt="Expo 57 ile yapıldı"></a>
</p>

<p align="center">
  <a href="https://github.com/Delivery-Plus0/delivery-plus-restaurant-app"><img src="https://img.shields.io/badge/GitHub-Restaurant%20App-181717?logo=github&logoColor=white" alt="GitHub'da restoran uygulaması"></a>
  <img src="https://img.shields.io/badge/React%20Native-0.86-20232A?logo=react&logoColor=61DAFB" alt="React Native 0.86">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Android%20%7C%20iOS%20%7C%20Web-ready-2E7D32" alt="Android, iOS ve web">
</p>

**Expo 57 / React Native 0.86 / Expo Router / TypeScript** ile yapıldı; web öncelikli (masaüstü ve dar tarayıcı genişlikleri) ve [müşteri uygulamasıyla](https://github.com/Delivery-Plus0/delivery-plus-customer-app) ile [sürücü uygulamasıyla](https://github.com/Delivery-Plus0/delivery-plus-driver-app) aynı temel ve tasarım sistemi üzerinde: API istemcisi, oturum yönetimi, `useResource` önbellek ve yoklaması, UI kiti ve teması, lint ve test kurulumu. Yalnızca Delivery Plus API gateway'ine konuşur; backend [Delivery-Plus0/delivery-plus](https://github.com/Delivery-Plus0/delivery-plus) deposundadır (issue #100).

## Ekranlar

<!-- Uygulamanın web derlemesinden üretilmiştir (ekranlar docs/screens içinde); elle düzenlemek yerine yeniden üretin. -->
<table>
<tr>
<td align="center"><b>English</b></td>
<td align="center"><b>العربية</b></td>
</tr>
<tr>
<td align="center"><img src="docs/screens/tour-en.webp" width="640" alt="Uygulamanın tüm ekranları sırayla, İngilizce"></td>
<td align="center"><img src="docs/screens/tour-ar.webp" width="640" alt="كل شاشات التطبيق بالترتيب، بالعربية"></td>
</tr>
<tr>
<td align="center"><a href="docs/screens/en/01-sign-in.md">▶ Ekran ekran gezin</a></td>
<td align="center"><a href="docs/screens/ar/01-sign-in.md">▶ جولة شاشة بشاشة</a></td>
</tr>
</table>

Örnek veriyle web derlemesinden, tablet çerçevesinde 10 ekran — İngilizce ve Arapça (sağdan sola). Her birinin **Önceki / Sonraki** düğmeleri olan kendi sayfası vardır; hepsi [galeride](docs/screens/README.md). Fotoğraflar: [Unsplash](https://unsplash.com/license).

## Özellikler (MVP)

| Alan | Ne çalışıyor | Backend sözleşmesi |
| --- | --- | --- |
| Hesap | Oturum açma (yalnızca RESTAURANT_OWNER hesapları; diğer roller bir oturum saklanmadan reddedilir). Sahip hesapları backend tarafından açılır | `POST /api/auth/login` |
| Restoranlar | Sahibin restoranları; sipariş alan ilkini açar, birden fazlaysa seçici gösterir | `GET /api/restaurants/me` (#59, belirtece göre kapsamlı) |
| Sipariş panosu | Şeritler: *Yeni siparişler* (CONFIRMED), *Mutfakta* (PREPARING), *Teslim almaya hazır*; sipariş başına ürünler, toplamlar ve yaş; diğer siparişler istenince; 10 sn'de bir yoklanır, aşağı çekince yenilenir | `GET /api/orders/restaurant/:restaurantId` (sahip rolü + sahiplik) |
| Mutfak eylemleri | Sipariş başına tek düğme: *Hazırlamaya başla* → *Teslim almaya hazır*. Hazır, otomatik görevlendirmeyi tetikler; görevlendirme ekranı yoktur | `PATCH /api/orders/:id/status` (`PREPARING`, `READY_FOR_PICKUP`) |
| Restoran durumu (Menü sekmesi) | *Açık / Meşgul / Kapalı*; bir admin restoranı ASKIYA ALDIĞINDA kilitlenir | `PATCH /api/restaurants/:id/status` |
| Ürün müsaitliği (Menü sekmesi) | Kategorilere göre menü; her ürün *Mevcut / Tükendi* tek anahtarla | `GET /api/menus/restaurants/:id/menu`, `PATCH /api/menus/menu-items/:id/availability` |

`CONFIRMED` durumu ödemeye aittir; uygulama hiçbir zaman ödeme, iptal veya sürücü atama sunmaz. Henüz yapılmadı: menü düzenleme (fiyatlar, yeni ürünler, görseller), çalışma saatleri, en yeni 50'nin ötesinde sipariş sayfalama. Backend boşluğu: sahipler API üzerinden hâlâ `SUSPENDED` ayarlayıp kaldırabiliyor (delivery-plus #125); uygulama bunu sunmaz.

## Başlarken

Gereksinimler: Node.js 22 ve backend geliştirme yığını (gateway `http://localhost:3000`).

```bash
cp .env.example .env.local     # EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
npm ci
npm run web
```

Demo sahip (backend'de `npm run seed` çalıştırdıktan sonra): backend veri yükleme çıktısına bakın. E2E yığınında (`:3100`): `qa.restaurant@delivery-plus.test`.

## Proje yapısı

```text
src/
├── app/            Expo Router ekranları: (auth)/login, (app)/(tabs)/home (Sipariş panosu) ve menu (durum + müsaitlik); (app)/_layout sahip rolünü korur
├── components/     Müşteri ve sürücü uygulamalarıyla paylaşılan UI kiti (ekran, kartlar, rozetler, düğmeler, girdiler, uyarılar, durum görünümleri) + restaurant-order-card, restaurant-picker
├── services/       API istemcisi (api.ts), session, auth, restaurants (sahibin restoranları), restaurant-orders (liste, durum), menus (menü, müsaitlik)
├── state/          restaurant.ts: paylaşılan restoran seçimi, useRestaurantOrders (yoklama), useRestaurantMenu, advanceOrder, setItemAvailability, setRestaurantStatus; resource-cache
├── hooks/          useResource (önbellek, yoklama, uçuş içi yinelenme engelleme), tema kancaları
├── utils/          order-status (etiketler, şeritler, sonraki mutfak adımı, restoran seçimi), availability (sahip durumları, menü gruplama), formatting, login errors (birim testli)
└── test/           Test kurulumu
```

## Test

| Düzey | Komut |
| --- | --- |
| Tip kontrolü | `npm run typecheck` |
| Lint (sıfır uyarı) | `npm run lint` |
| Birim testleri (vitest) | `npm test` |
| Web dışa aktarma | `npm run export:web` |
| UI / E2E (Maestro; backend'in izole E2E yığınına karşı) | `npm run e2e:smoke -- --build --headless`, `npm run e2e:all -- --headless` |

Setler, test verisi ve çalıştırma biçimi için [e2e/README.md](e2e/README.md) dosyasına bakın.

## CI, dallar ve katkı

CI; tip kontrolü, lint, birim testleri ve bir web dışa aktarması çalıştırır; E2E iş akışı her PR'de Maestro smoke setini (gecelik her şeyi) çalıştırır; Güvenlik iş akışı CodeQL, `npm audit` ve Trivy dosya sistemi/sır taraması yapar. `dev` varsayılan daldır; `testing` ve `main` backend'in modelini izler. Bkz. [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) ve [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lisans

Bkz. [LICENSE](LICENSE).
