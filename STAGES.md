# Quiz3 Trivia – Geliştirme Aşamaları

## Mevcut Durum: Simülatör Geliştirme Modu

Simülatörde Aptos Connect (deep link callback) güvenilir çalışmadığı için, geliştirme sırasında **Aptos Connect atlanarak** devam edilebilir.

---

## Aşama 1: Temel Altyapı ✅

- [x] Expo + React Native projesi
- [x] Polyfill'ler ve index.js
- [x] Aptos Connect SDK kurulumu
- [x] Deep linking konfigürasyonu
- [x] Provider ve Connect butonu
- [x] Ekranlar (Login, Home, Profile, Trivia)
- [x] NativeWind (Tailwind)

---

## Aşama 2: Simülatör Modu (Aptos Connect Atlama) ✅

- [x] `SimulatorAuthContext` – mock hesap state
- [x] `useActiveAccount` hook – gerçek veya mock hesap
- [x] Login ekranında **"Simülatör Modu – Giriş Yap"** butonu (sadece `__DEV__`)
- [x] Home / Profile ekranlarında simülatör modu desteği
- [x] Çıkış yaparken hem gerçek hem mock hesap temizlenir

**Kullanım:** Geliştirme sırasında Login ekranında sarı **"Simülatör Modu – Giriş Yap"** butonuna tıklayarak Aptos Connect olmadan uygulamaya girebilirsiniz.

---

## Aşama 3: Trivia Akışı (Simülatörde Devam)

- [ ] Trivia soruları ve cevap akışı iyileştirmesi
- [ ] Soru setleri / kategoriler
- [ ] Skor takibi (local)
- [ ] Sonuç ekranı

---

## Aşama 4: Gerçek Cihaz – Aptos Connect

Bu aşama **gerçek cihazda** (development build) test edilir:

- [ ] Aptos Connect ile Google girişi
- [ ] Deep link callback doğrulaması
- [ ] Gerçek Aptos adresi ile trivia oynama

---

## Aşama 5: Backend / On-chain (İleride)

- [ ] Skorları zincire yazma
- [ ] Liderlik tablosu
- [ ] Ödül mekanizması

---

## Notlar

| Ortam | Aptos Connect | Önerilen |
|-------|----------------|----------|
| **Simülatör** | Deep link callback sorunlu | Simülatör Modu ile devam |
| **Gerçek cihaz** | Çalışır | Aptos Connect kullan |
| **Expo Go** | Native modül yok | Development build kullan |
