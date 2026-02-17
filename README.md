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

## Ekranlar

- **Login**: Google ile Giriş Yap
- **Ana Sayfa**: Bağlı adres, Trivia başlat
- **Profil**: Hesap adresi, Çıkış Yap
- **Trivia**: Örnek soru-cevap (mock veri)
