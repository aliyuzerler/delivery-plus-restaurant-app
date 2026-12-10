# Delivery Plus — React Native Copilot Yetenekleri

Bu dizin, **Delivery Plus mobil istemcisini** geliştirmek için yapay zekâ mühendislik temelidir. Mobil
uygulamanın kendisini içermez — henüz `ios/`, `android/`, ekran veya gezinme kodu yoktur. Bu iş
başladığında Copilot'un uygulaması gereken kılavuzları içerir.

Buradaki her şey, yazım anındaki gerçek backend'e dayanır (depo
`Delivery-Plus0/delivery-plus`, dal `dev`, işlem `afee937`). Backend değiştiğinde yeniden
inceleyin — bu dokümanların sonsuza dek doğru kaldığını varsaymayın. Neyin yeniden denetleneceği
için her yeteneğin "Güvenmeden önce doğrulayın" notuna bakın.

## Neden tek büyük bir talimat dosyası yerine yetenekler

`.github/copilot-instructions.md` (depo eklerse) kısa kalmalı ve yalnızca buraya işaret etmelidir.
Aşağıdaki her yetenek tek bir konuya odaklanır; böylece Copilot her istekte devasa bir istem yerine
yalnızca görevle ilgili olanı yükler.

## Yetenekler ve Copilot her birini ne zaman kullanmalı

| Yetenek | Ne zaman kullanılır |
|---|---|
| `react-native-feature-development` | Her "X özelliğini uygula" isteği. Giriş noktası budur — önce incelemeyi söyler, sonra gerekçe → sözleşme → tipler → servis → kancalar → UI → ekran → testler hattını yürütür. Önemsiz olmayan her şey için buradan başlayın. |
| `react-native-architecture` | Klasör yerleşimi, modül sınırları, yeni bir kod parçasının nerede yaşayacağına karar verme. |
| `react-native-components` | Herhangi bir UI bileşenini oluşturma veya inceleme. |
| `react-native-design-system` | Renk, aralık, tipografi veya dokunma hedefi boyutu seçme; görsel her şey. `BRANDING.md` ile birlikte kullanılır. |
| `react-native-api-integration` | Herhangi bir ağ çağrısı ekleme veya değiştirme. `API-CONTRACT.md` ile birlikte kullanılır. |
| `react-native-auth` | Oturum açma, kaydolma, oturum geri yükleme, belirteç saklama, korumalı istekler. |
| `react-native-navigation` | Ekran ekleme, kimlikle korunmuş rotalar, derin bağlantılar, rota parametreleri. |
| `react-native-state-management` | Bir şeyin yerel UI durumu, sunucu durumu mı yoksa global durum mu olduğuna karar verme. |
| `react-native-forms` | Her girdi formu: kayıt, oturum açma, ödeme, profil düzenleme. |
| `react-native-performance` | Listeler, görseller, yeniden çizim sorunları, başlangıç süresi. |
| `react-native-accessibility` | Her etkileşimli bileşen — `react-native-components` ile *birlikte*, sonra değil. |
| `react-native-security` | Belirteç saklama, sırlar, günlükleme, derin bağlantılar, WebView'ler. |
| `react-native-testing` | Her düzeyde test yazma veya inceleme. |
| `react-native-code-review` | Mobil kod için bir diff'i veya PR'ı inceleme. |

## Yetenekler birbirıyla nasıl ilişkili

`react-native-feature-development` orkestra şefidir: diğer yeteneklere, iş akışında geçerli oldukları
noktada başvurur (sözleşme → `react-native-api-integration`,
UI → `react-native-components` + `react-native-design-system` vb.) içeriklerini yinelemek yerine.
Bu yetenekleri genişletiyorsanız bu deseni koruyun — bir konuyu tam olarak tek bir yeteneğe koyun ve
diğerlerinden çapraz başvurun.

## Neler nerede

- **Marka varlıkları**: `assets/logo.png` (birleşik logo + yazı işareti; depo README'sinde kullanılır)
  ve `assets/icon.png` (126×126, yalnızca işaret). Doğrulanmış renkler ve kullanım için
  `react-native-design-system/BRANDING.md` dosyasına bakın.
- **Backend API sözleşmesi**: bu depoda işlenmiş bir OpenAPI JSON dosyası yoktur. Gateway her servisin
  canlı Swagger'ını `/docs` altında birleştirir (bkz.
  `services/api-gateway/src/main.ts`). Gerçek sözleşmeyi incelemek ve bugün var olan uç ailelerinin
  özeti için `react-native-api-integration/API-CONTRACT.md` dosyasına bakın.
- **Backend mimari başvurusu**: `.project-context/` (özellikle `02-system-architecture.md`,
  `06-api-gateway.md`, `07-auth-and-security.md`, `10-conventions-and-patterns.md`,
  `11-testing-strategy.md`) ve `docs/services/*.md`.

## Mobil mimari nasıl evrilmeli

Henüz hiçbir mobil yığını kararı verilmedi (gezinme kütüphanesi, durum kütüphanesi, HTTP istemcisi).
`react-native-architecture`, `react-native-navigation` ve `react-native-state-management`
*biçimleri* anlatır, zorunlu bağımlılıklar değil — ilk gerçek özellik uygulaması somut kütüphaneleri
seçmeli, seçimi bir kez belgelemeli ve o noktadan sonra her yetenek bu seçimi yeniden tartmak yerine
varsaymalıdır.
