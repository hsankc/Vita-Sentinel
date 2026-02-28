# Vita Sentinel - Agentic İşlem Güvenlik Duvarı

![Vita Sentinel Dashboard](./public/window.svg) <!-- Ekran görüntüsü yolunu daha sonra değiştirebilirsin -->

**Vita Sentinel**, Monad ekosistemi için özel olarak tasarlanmış yapay zeka destekli, "agentic" bir işlem güvenlik katmanıdır. Cüzdanınız ile potansiyel olarak zararlı akıllı sözleşmeler arasında akıllı bir güvenlik duvarı görevi görür.

*Sadece onaylama. Anla. Simüle Et. Koru.*

## 🌟 Problem

Hızlı inovasyon ve karmaşık akıllı sözleşme etkileşimleriyle karakterize edilen Web3 alanı, oltalama (phishing) saldırıları, kötü niyetli imza talepleri ve şeffaf olmayan işlem verileriyle doludur. Kullanıcılar genellikle işlemleri körü körüne imzalar; karmaşık onaltılık (hex) dizeleri deşifre edemez veya etkileşimde bulundukları sözleşmelerin altında yatan mantığı anlayamazlar.

## 🛡️ Çözüm: Vita Sentinel

Vita Sentinel, işlem verilerini yürütülmeden *önce* yakalar ve analiz eder. Karmaşık hex calldata'sını (işlem verisini) insanların okuyabileceği, eyleme dönüştürülebilir istihbarata çevirir.

### Ana Özellikler
*   **Derin Hex Analizi:** Bir fonksiyon çağrısının (örn. `approve`, `transferFrom` veya özel drainer mantığı) gerçek amacını ortaya çıkarmak için işlem calldata'sını anında deşifre eder.
*   **Agentic Yapay Zeka Simülasyonu:** LLM'ler (OpenAI GPT-4o-mini) tarafından desteklenen Vita Sentinel, işlem bağlamını "simüle eder" ve teknik ancak anlaşılması kolay bir karar (SECURE - GÜVENLİ veya DANGEROUS - TEHLİKELİ) üretir.
*   **Siberpunk UI/UX:** Güvenlik tarama sürecini gerçek zamanlı olarak görselleştiren, Monad'ın paralel yürütme motorundan (parallel execution) ilham alan eşzamanlı kontrolleri gösteren, terminal tarzı, sürükleyici bir arayüz.
*   **Demo Modu:** Gerçek bir cüzdan bağlamadan güvenlik duvarını test etmek için yerleşik güvenli ve tehlikeli işlem senaryoları.

## 🚀 Kullanılan Teknolojiler

*   **Next.js 14+ (App Router):** Yüksek performanslı, React tabanlı frontend için.
*   **Wagmi & RainbowKit:** Sağlam, birleştirilmiş cüzdan bağlantısı ve Web3 etkileşimleri için.
*   **Monad Testnet:** Hızlı ve EVM uyumlu Monad ekosistemine bağlanmak üzere yerel olarak yapılandırıldı.
*   **Tailwind CSS & Framer Motion:** Şık, siberpunk temalı arayüz ve akıcı animasyonlar için.
*   **OpenAI API:** Bağlamsal güvenlik analizi ve kararlar üretmek için.

## 🛠️ Başlangıç (Yerel Geliştirme)

### Gereksinimler
*   Node.js (v18 veya üzeri)
*   npm, yarn veya pnpm
*   OpenAI API Anahtarı

### Kurulum adımları

1.  **Repoyu klonlayın:**
    ```bash
    git clone https://github.com/hsankc/Vita-Sentinel.git
    cd Vita-Sentinel
    ```

2.  **Bağımlılıkları yükleyin:**
    ```bash
    npm install
    # veya yarn install
    ```

3.  **Ortam Ayarları:**
    `.env.example` dosyasının adını `.env.local` olarak değiştirin ve kendi OpenAI API anahtarınızı ekleyin:
    ```env
    OPENAI_API_KEY=senin_gercek_api_anahtarin
    ```

4.  **Geliştirme sunucusunu başlatın:**
    ```bash
    npm run dev
    ```

5.  Projenin çalıştığını görmek için tarayıcınızdan [http://localhost:3000](http://localhost:3000) adresine gidin.

## 🔧 Nasıl Çalışıyor? (Arka Plan)

1.  **Giriş:** Kullanıcı bir Hedef Kontrat (Target Contract) adresi ve İşlem Verisi (Transaction Calldata - HEX) sağlar.
2.  **Simülasyon Motoru:** Frontend görsel bir "tarama" başlatır ve karmaşık güvenlik kontrollerini taklit eden UI bileşenleri render eder.
3.  **Yapay Zeka Analizi (API):** Girilen veriler, Next.js uygulamasının `/api/analyze` rotasına gönderilir.
4.  **LLM İşlemi:** OpenAI modeli, siber güvenlik uzmanı olarak hareket etmesi için kesin bir komut (prompt) alır. Girdi kalıplarını analiz eder ve güvenliği tahmin eden yapılandırılmış bir JSON yanıtı döndürür.
5.  **Karar:** Frontend, yapay zekanın adım adım analizini ve nihai kararını (SECURE veya DANGEROUS) ekranda gösterir.

---
*Monad Ekosistemi için ❤️ ile geliştirildi.*
