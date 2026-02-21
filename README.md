# Quiz3 Trivia - Aptos Keyless Mobil App

Aptos Keyless entegrasyonlu Trivia mobil MVP uygulaması. Yol haritasının ilk aşaması (Milestone 1) kapsamında geliştirilmiştir.

## Özellikler

- **Aptos Keyless**: Google ile sosyal giriş (1-tıkla kayıt)
- **React Native (Expo)**: iOS ve Android desteği
- **Aptos Connect SDK**: `@aptos-connect/react-native-dapp-sdk`
- **Testnet**: Aptos Testnet üzerinde çalışır

## Kurulum

```bash
npm install --legacy-peer-deps
```

## Çalıştırma

### iOS / Android (Önerilen)

Native modüller (`react-native-inappbrowser-reborn`) kullandığı için development build gerekir:

```bash
npx expo prebuild
npx expo run:ios
# veya
npx expo run:android
```

### Expo Go ile (Sınırlı)

Expo Go, bazı native modülleri desteklemediği için in-app browser çalışmayabilir. Tam deneyim için development build kullanın.

```bash
npx expo start
```

## Web Desteği

Bu aşamada web platformu desteklenmemektedir. Aptos Connect React Native SDK ve ilgili bağımlılıklar mobil için tasarlanmıştır.

## Yapılandırma

- **Deep Link**: `quiz3://aptos-connect/callback`
- **Network**: Aptos Testnet
- **Config**: `lib/aptos.ts`

## On-Chain Akış (V2)

`contract` altındaki Move Kontrat V2 ile akış artık sezon bazlıdır:

- sezon aç/kapat
- round commitment hash kaydı
- batch sonuç kaydı
- merkle root finalize
- proof ile doğrulanabilir skor claim

Detaylı komutlar için: `contract/README.md`

### Simülatör Modu

1. `.env` oluştur (`.env.example` referans)
2. `EXPO_PUBLIC_SIMULATOR_PRIVATE_KEY`: Test cüzdanı private key (Faucet'ten APT alın)
3. `EXPO_PUBLIC_QUIZ_MODULE_ADDRESS`: Deploy edilen kontrat adresi

### Move Kontratı Deploy

```bash
cd contract
aptos move compile --named-addresses quiz3=<YOUR_ADDRESS>
aptos move publish --named-addresses quiz3=<YOUR_ADDRESS> --assume-yes
```

## Ekranlar

- **Login**: Google ile Giriş Yap / Simülatör Modu
- **Ana Sayfa**: Hemen Oyna (Tek Başına, Karşılıklı, Etkinlikler)
- **Trivia**: Soru-cevap, skor, timer
- **Sonuç**: Skor, Zincire Gönder butonu
