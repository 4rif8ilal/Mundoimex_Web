# Mundoimex Kurumsal Web Sitesi

**Mundoimex Global Lojistik ve Dış Ticaret A.Ş.** ile **Mundoimex Gümrük Müşavirliği A.Ş.** için React ve Vite ile sıfırdan geliştirilmiş, modern ve duyarlı (responsive) kurumsal web arayüzü.

- **Canlı Site (GitHub Pages):** https://yigit-cevik.github.io/Mundoimex_Web/
- **Kaynak Depo:** https://github.com/yigit-cevik/Mundoimex_Web

---

## Genel Bakış

Mundoimex’in **“Tam Zamanında”** ilkesi doğrultusunda tasarlanan bu arayüz; ziyaretçilerin kara, hava ve deniz taşımacılığı, gümrüklü/gümrüksüz depolama ve gümrük müşavirliği hizmetlerine en hızlı şekilde ulaşmasını ve tek tıkla aksiyon almasını (teklif talebi, telefon, e-posta, konum) hedefler. Kurum tarihçesi, kalite politikası ve kurumsal kimlik hikâyesi ise ayrı bir **Hakkımızda** sayfasında sunulur.

### Öne Çıkan Özellikler

- **Resmi Vektör Logo Sistemi:** Kurumsal kimlik kılavuzundan birebir çıkarılmış SVG Bézier vektör logoları (`Emblem`, `Wordmark`, `logoPaths.js`); ünvansız ana marka kullanımı ile `Open Sans Platin` ünvanlı şirket logolarını ve açık/koyu zemin kurallarını otomatik destekler.
- **Kurumsal Renk Paleti:**
  - **Turkuaz (`--turkuaz`):** `#4ACCD4` *(PANTONE 319 C — Grup ortak rengi)*
  - **Turuncu (`--lojistik`):** `#F56600` *(PANTONE 165 C — Mundoimex Global Lojistik ve Dış Ticaret A.Ş.)*
  - **Kırmızı (`--gumruk`):** `#CE142B` *(Mundoimex Gümrük Müşavirliği A.Ş.)*
  - **Derin Turkuaz (`--teal`):** `#007F87` *(Birincil etkileşim ve bağlantı vurgusu)*
- **Hızlı ve Sunucusuz Etkileşim:** Teklif ve kariyer formları harici bir arka uç gerektirmeden ziyaretçinin e-posta istemcisinde `info@mundoimex.com` adresine hazır mesaj oluşturur.

---

## Sayfalar ve Bölümler

| Adres | İçerik |
| --- | --- |
| `/` | **Ana Sayfa:** Dönen ekinoks amblemli Hero ve 4 hızlı erişim aksiyonu, **Gümrük Çözümleri** (İthalat, İhracat, Askıya Alma, Danışmanlık sekmeleri), **Lojistik Çözümleri** (Kara, Hava, Deniz özel vektör kartları), **Depolama** (antrepo ve depo yönetimi) ve **Dijital Hizmetler** (E-Gümrük, Kariyer, Teklif) |
| `/#/hakkimizda` | **Hakkımızda:** Temel göstergeler, kaydırma duyarlı etkileşimli **Tarihçe Zaman Çizgisi**, **Kalite Politikası**, **Logonun Hikâyesi**, Pantone renk kartelası ve **Şirket Logoları** |

### Açılır Pencereler (Modal)

Klavye erişilebilirliğine (`Esc`, odak geri dönüşü, dış tıklama) sahip pencereler:
- **Teklif Formu**
- **Kariyer Başvurusu**
- **E-Gümrük Uygulamaları** (ICS, EORI, AEO, REX, Tek Pencere, SEA)
- **İletişim ve Konum** (İletişim bilgileri ve gömülü Google Haritalar)

---

## Teknoloji Yığını

- **Arayüz:** [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- **Animasyonlar:** [Motion](https://motion.dev/) (`motion/react`)
- **Tipografi:** [Archivo Variable](https://fontsource.org/fonts/archivo) (`@fontsource-variable/archivo`)
- **Stil Mimarisi:** Özel CSS tasarım tokenları (`src/styles/tokens.css`, `src/styles/base.css`, `src/styles/site.css`)
- **Yayınlama:** `gh-pages` dalı üzerinden GitHub Pages statik yayını

---

## Proje Yapısı

```text
├── public/                 # SVG ve PNG favicon dosyaları ile statik varlıklar
├── src/
│   ├── assets/             # Yüksek çözünürlüklü amblem görseli
│   ├── components/         # Logo, logoPaths, Header, Footer, Orbit, Timeline, HoverSlider, Vehicles, Modal
│   ├── data/
│   │   └── content.js      # Tüm site metinleri, şirket ünvanları ve iletişim verileri
│   ├── pages/              # Site (Ana Sayfa) ve AboutPage (Hakkımızda)
│   ├── sections/           # Hero, Customs, Logistics, Storage, Services
│   ├── styles/             # tokens.css, base.css, site.css
│   ├── App.jsx             # Hash tabanlı sayfa yönlendirmesi ve modal yönetimi
│   └── main.jsx            # Uygulama giriş noktası
├── DESIGN.md               # Arayüz ve kurumsal kimlik tasarım notları
├── index.html              # Kök HTML belgesi
└── vite.config.js          # Vite yapılandırması (/Mundoimex_Web/ taban yolu)
```

---

## Kurulum ve Çalıştırma

### Gereksinimler

- [Node.js](https://nodejs.org/) 18 veya üzeri ve `npm`

### Yerel Geliştirme Ortamı

```bash
npm install
npm run dev
```

### Üretim Derlemesi ve Önizleme

```bash
npm run build
npm run preview
```

### GitHub Pages Yayını (`gh-pages` Dalı)

Projeyi `dist/` klasörüne derler ve doğrudan `gh-pages` dalına yayınlar:

```bash
npm run deploy
```

---

## Lisans ve İçerik

Marka adı, kurumsal logolar, metinler ve görseller **Mundoimex Global Lojistik ve Dış Ticaret A.Ş.** ile **Mundoimex Gümrük Müşavirliği A.Ş.**’ye aittir.
