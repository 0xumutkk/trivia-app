---
name: Aptos Keyless Trivia Mobile App
overview: Yol haritasının ilk aşamasına (Milestone 1) göre, Aptos Keyless entegrasyonlu React Native Trivia mobil MVP uygulaması oluşturulacak. Sosyal giriş akışı @aptos-connect/react-native-dapp-sdk ile sağlanacak, Testnet üzerinde çalışacak.
todos: []
isProject: false
---

# Aptos Keyless Entegrasyonlu Trivia Mobil App - İlk Aşama Planı

Yol haritası PDF'ine göre **Milestone 1** ve **1-2. Hafta** hedefleri:

- Keyless SDK entegrasyonu ve sosyal giriş akışının mobil istemcide doğrulanması
- Testnet üzerinde mobil MVP yayını

---

## Mimari Özeti

```mermaid
flowchart TB
    subgraph App [React Native App]
        UI[Trivia UI]
        AC[ReactNativeACDappClient]
        Polyfills[Polyfills]
    end

    subgraph AptosConnect [Aptos Connect]
        InAppBrowser[In-App Browser Modal]
        SocialLogin[Google/Apple Sign-In]
        Keyless[Keyless Account Derivation]
    end

    subgraph Aptos [Aptos Testnet]
        Chain[Aptos Blockchain]
    end

    UI --> AC
    AC --> InAppBrowser
    InAppBrowser --> SocialLogin
    SocialLogin --> Keyless
    Keyless --> Chain
    Polyfills --> AC
```



---

## Teknoloji Yığını (Yol Haritasından)


| Katman            | Teknoloji                            |
| ----------------- | ------------------------------------ |
| Frontend          | React Native (Expo)                  |
| Blockchain Bridge | @aptos-connect/react-native-dapp-sdk |
| State Management  | TanStack Query                       |
| Styling           | NativeWind (Tailwind CSS)            |
| Network           | Aptos Testnet                        |


---

## Uygulama Adımları

### 1. Proje Kurulumu

- **Expo** ile React Native projesi oluşturulacak (native modüller için `expo-dev-client` kullanılacak)
- Workspace: `[/Users/umutkiziltoprak/trivia-app](/Users/umutkiziltoprak/trivia-app)` (şu an boş)

### 2. Bağımlılıklar

**Ana paketler:**

```
@aptos-connect/react-native-dapp-sdk
@aptos-labs/ts-sdk
@react-native-async-storage/async-storage
react-native-inappbrowser-reborn
```

**Polyfill'ler** (Keyless kriptografi için zorunlu):

```
react-native-get-random-values
fast-text-encoding
```

**UI ve state:**

```
@tanstack/react-query
nativewind
tailwindcss
```

### 3. Polyfill Konfigürasyonu

`index.js` veya `App.tsx` en üstünde (herhangi bir import'tan önce):

```javascript
import "react-native-get-random-values";
import "fast-text-encoding";
```

### 4. Deep Linking

Yol haritasına göre: `quiz3://aptos-connect/callback`

- **iOS**: `Info.plist` içinde `CFBundleURLTypes` ve `CFBundleURLSchemes`
- **Android**: `AndroidManifest.xml` içinde `intent-filter` ile custom scheme
- **Expo**: `app.json` / `app.config.js` içinde `scheme` ayarı

### 5. Aptos Connect Provider ve Keyless Akışı

`ReactNativeACDappClientContextProvider` ile uygulama sarılacak:

```typescript
const config = {
  dappName: "Quiz3 Trivia",
  dappImageURI: "https://...", // App icon URL
  defaultNetwork: Network.TESTNET,
  redirectUri: "quiz3://aptos-connect/callback",
};
```

`useACDappClient().connect()` çağrıldığında:

- In-app browser açılır
- Kullanıcı "Google ile Giriş" seçer
- Aptos Connect Keyless akışını yönetir (EphemeralKeyPair, JWT, ZKP, hesap türetme)
- Callback ile uygulama geri döner

### 6. Ekran Yapısı (MVP)


| Ekran       | Açıklama                                                |
| ----------- | ------------------------------------------------------- |
| **Login**   | "Google ile Giriş Yap" butonu, Aptos Connect tetiklenir |
| **Home**    | Bağlı adres gösterimi, basit trivia başlat butonu       |
| **Trivia**  | Örnek soru-cevap UI (bu aşamada mock/statik veri)       |
| **Profile** | Hesap adresi, disconnect                                |


### 7. Güvenlik (Yol Haritası Gereksinimi)

Yol haritası: *"Keyless geçici secret anahtarlarının iOS Keychain veya Android Keystore'da saklanması"*

- `@aptos-connect/react-native-dapp-sdk` varsayılan olarak `AsyncStorage` kullanır
- İlk aşamada SDK’nın kendi depolama mekanizması kullanılacak
- İleride `react-native-keychain` ile güvenli depolama eklenebilir (Milestone 2+)

### 8. OIDC / Google Cloud Ayarları (Geliştirici Tarafı)

Aptos Connect, Google OAuth üzerinden çalışır. Geliştirici:

1. [Google Cloud Console](https://console.cloud.google.com/) üzerinde proje oluşturmalı
2. OAuth consent screen yapılandırmalı
3. OAuth client ID (Web veya mobil) oluşturmalı
4. Aptos Connect Dashboard’da (varsa) dApp’i kaydetmeli

*Not: Aptos Connect kendi OIDC entegrasyonunu yönetiyor olabilir; dokümantasyon doğrulanacak.*

---

## Dosya Yapısı (Önerilen)

```
trivia-app/
├── app/
│   ├── _layout.tsx          # Provider'lar, QueryClient
│   ├── index.tsx            # Login / Redirect
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx        # Home
│   │   └── profile.tsx      # Profile
│   └── trivia/[id].tsx      # Trivia oyun ekranı
├── components/
│   ├── ConnectButton.tsx
│   └── ...
├── lib/
│   └── aptos.ts             # Aptos client, config
├── app.json
├── package.json
└── tailwind.config.js
```

---

## Bağımlılık Sırası

1. Expo + React Native projesi
2. Polyfill'ler ve `index.js` güncellemesi
3. `@aptos-connect/react-native-dapp-sdk` ve peer deps
4. Deep linking (iOS/Android/Expo config)
5. Provider ve Connect butonu
6. Ekranlar (Login, Home, Profile, basit Trivia)
7. NativeWind kurulumu

---

## Dikkat Edilecek Noktalar

- **react-native-inappbrowser-reborn**: Native modül; Expo managed workflow’da `expo-dev-client` ile prebuild gerekir
- **Testnet**: `Network.TESTNET` kullanılacak; API key (Geomi) opsiyonel, rate limit için faydalı
- **Redirect URI**: Deep link scheme (`quiz3`) ile tam uyum sağlanmalı

---

## Sonraki Aşamalar (Bu Plan Dışı)

- **3-4. Hafta**: WebSocket backend, senkronize soru motoru
- **5-6. Hafta**: Move kontratları, Merkle Tree ödül sistemi
- **7-8. Hafta**: Randomness API, anti-cheat

