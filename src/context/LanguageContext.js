import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  tr: {
    nav: {
      subtitle: "Küresel Keşif",
      home: "Ana Sayfa",
      features: "Özellikler",
      preview: "Önizleme",
      security: "Güvenlik",
      download: "İndir",
      cta: "Uygulamayı İndir",
    },
    hero: {
      badge: "180+ Ülke · Anlık AI Çeviri",
      titlePart1: "Dünyayla Anında Bağlan,",
      titleHighlight: "Kültürleri Keşfet.",
      description:
        "Canlı uçuş radarı, anlık yapay zeka çevirisi, kültürel nüans açıklamaları ve dijital seyahat pasaportuyla sınırların ötesinde yeni insanlarla tanış.",
      viewPreview: "Ekranları İncele",
      stat1Value: "180+",
      stat1Label: "Bağlantılı Ülke",
      stat2Value: "AI",
      stat2Label: "Kültürel Nüans Çevirisi",
      stat3Value: "Pasaport",
      stat3Label: "Ülke Damgası & Mil",
      routeTag: "CANLI EŞLEŞME",
      routeFrom: "IST",
      routeTo: "TYO",
      routeMeta: "8.960 km · 3 sn içinde bağlandı",
      trHead: "ANLIK ÇEVİRİ",
      trPair: "IT → TR",
      trOrig: "“In bocca al lupo!”",
      trDst: "“Bol şans!”",
      frameLabel: "Gerçek Olyvoo Arayüzü",
    },
    features: {
      eyebrow: "Neden Olyvoo?",
      title: "Sadece Sohbet Değil, Gerçek Kültür Köprüsü",
      subtitle:
        "Yabancı dil bilmeden 180'den fazla ülkeden insanlarla doğal, güvenli ve eğlenceli sohbetler kur.",
      nuanceCard: {
        eyebrow: "İnteraktif Yapay Zeka Demomuz",
        title: "Anlık Çeviri & Kültürel Nüans",
        desc: "Aşağıdaki deyimlere tıkla, Olyvoo'nun kelime çevirisinin ötesine geçip kültürel anlamı nasıl açıkladığını hemen dene.",
        originalLabel: "Orijinal İfade",
        literalLabel: "Kelime Anlamı",
        meaningLabel: "Gerçek Kültürel Anlam",
        idioms: [
          {
            lang: "IT → TR",
            country: "İtalya",
            phrase: "In bocca al lupo!",
            literal: "“Kurdun ağzına!”",
            translated: "“Bol şans!”",
            note: "İtalya'da sınav, uçuş veya önemli bir an öncesi söylenen çok sıcak bir iyi şans dileğidir.",
          },
          {
            lang: "JP → TR",
            country: "Japonya",
            phrase: "頑張って! (Ganbatte!)",
            literal: "“Sıkı dayan!”",
            translated: "“Elinden gelenin en iyisini yap!”",
            note: "Sadece başarı değil, kişinin çabasını destekleyen samimi bir Japon motivasyon ifadesidir.",
          },
          {
            lang: "FR → TR",
            country: "Fransa",
            phrase: "C'est la vie.",
            literal: "“Bu hayat.”",
            translated: "“Hayat bu, olur böyle şeyler.”",
            note: "Kontrol dışı durumları zarafetle kabullenmek ve ortamı yumuşatmak için kullanılır.",
          },
        ],
      },
      radarCard: {
        eyebrow: "Canlı Uçuş Radarı",
        title: "180+ Ülke Rotası",
        desc: "Hedef ülkeni seç veya küresel rastgele rotayı başlat; saniyeler içinde yeni bir kültürle eşleş.",
        codes: ["TR", "IT", "JP", "US", "DE", "FR", "BR", "KR"],
        stat: "3 sn ortalama eşleşme",
      },
      passportCard: {
        eyebrow: "Dijital Seyahat Pasaportu",
        title: "Konuştukça Damga Topla",
        desc: "Tanıştığın her yeni ülke pasaportuna işlenir, seyahat mili kazanır ve paylaşılabilir kartın oluşur.",
        progressLabel: "14 / 195 ülke damgalandı",
        continentsLabel: "4 Kıta",
        milesBadge: "+350 Mil",
      },
      exploreCard: {
        eyebrow: "Küresel Keşfet Akışı",
        title: "Dünyadan Anlar, Tek Akışta",
        desc: "Gezginlerin paylaşımlarını ruh haline göre filtrele, çift dokunuşla beğen ve açıklamaları kendi dilinde oku.",
        moods: ["Tümü", "Gezgin", "Kahve", "Doğa"],
        caption: "“Yağmur sonrası Kyoto bahçelerinde sonbahar dokusu.”",
        likes: "248 Beğeni",
      },
      rewardsCard: {
        eyebrow: "Liderlik & VIP Ekosistemi",
        title: "Şans Çarkı, Podyum ve VIP",
        desc: "Her gün ücretsiz çark çevirip coin kazan, haftalık sıralamada yüksel ve sınırsız rota filtrelerini aç.",
        perks: [
          "Ülke ve cinsiyet filtreleri",
          "Profil ziyaretçilerini görme",
          "Sınırsız AI Kültürel Nüans",
        ],
      },
    },
    preview: {
      eyebrow: "Gerçek Ürün Ekranları",
      title: "Olyvoo Deneyimini Keşfet",
      subtitle:
        "Aşağıdaki 6 ekranı seçerek uygulamanın canlı uçuş radarından VIP ayrıcalıklarına kadar tüm arayüzünü incele.",
      screens: [
        {
          id: "01",
          shortTitle: "Canlı Radar",
          title: "Ana Ekran & Canlı Uçuş Radarı",
          desc: "180+ ülke arasından rotanı seç, çevrimiçi gezgin sayısını canlı gör ve tek dokunuşla uçuş radarını başlat.",
          bullets: ["Global veya ülke bazlı rota", "Canlı çevrimiçi radar", "Hızlı cinsiyet seçici"],
          src: "/showcase/tr/01.jpg",
        },
        {
          id: "02",
          shortTitle: "AI Çeviri",
          title: "Sohbet, Anlık Çeviri & Kültürel Nüans",
          desc: "Fotoğraf, sesli mesaj ve metin sohbetlerinde mesajlar anında çevrilir; deyimler tek dokunuşla açıklanır.",
          bullets: ["Çift yönlü canlı çeviri", "Kültürel Nüans kartları", "Sesli mesaj & fotoğraf"],
          src: "/showcase/tr/02.jpg",
        },
        {
          id: "03",
          shortTitle: "Keşfet",
          title: "Küresel Keşfet Akışı",
          desc: "Dünyanın farklı şehirlerinden gezginlerin paylaştığı anları ruh haline göre filtrele ve etkileşime geç.",
          bullets: ["Akış & 2'li galeri modu", "Mood bazlı filtreleme", "Otomatik yorum çevirisi"],
          src: "/showcase/tr/03.jpg",
        },
        {
          id: "04",
          shortTitle: "Pasaport",
          title: "Dijital Seyahat Pasaportu",
          desc: "Tanıştığın her ülke pasaportuna altın çerçeveli damga olarak eklenir; paylaşılabilir kartını tek tıkla üret.",
          bullets: ["Otomatik ülke damgası", "Toplam mil ve kıta takibi", "Hikaye uyumlu paylaşım kartı"],
          src: "/showcase/tr/04.jpg",
        },
        {
          id: "05",
          shortTitle: "Sıralama",
          title: "Küresel Liderlik Tablosu",
          desc: "Haftalık ve tüm zamanlar sıralamalarında mil topla; ülkende ve dünyada ilk 3 podyumuna çık.",
          bullets: ["Haftalık & tüm zamanlar", "Ülke veya global filtre", "Haftalık coin ödülleri"],
          src: "/showcase/tr/05.jpg",
        },
        {
          id: "06",
          shortTitle: "Çark & VIP",
          title: "Günlük Şans Çarkı & VIP Ayrıcalıklar",
          desc: "Ücretsiz günlük çarkla jackpot coinleri yakala; Premium ve VIP paketleriyle tüm filtreleri aç.",
          bullets: ["Günlük ücretsiz çevirme", "1.000 Coin jackpot dilimi", "VIP rozet ve ekstra filtreler"],
          src: "/showcase/tr/06.jpg",
        },
      ],
    },
    security: {
      eyebrow: "Güvenlik ve Gizlilik",
      title: "Verilerin ve Topluluğun Güvende",
      subtitle:
        "Cloudflare uç güvenliği, şifreli iletişim ve şeffaf mağaza uyumluluk araçlarıyla Olyvoo her katmanda korunur.",
      cards: [
        {
          title: "Şifreli Altyapı & HTTPS",
          desc: "Tüm web trafiği Cloudflare TLS/HSTS koruması ve sıkı güvenlik başlıkları (CSP, X-Frame-Options, nosniff) ile sunulur.",
        },
        {
          title: "Aktif Topluluk Güvenliği",
          desc: "Uygulama içi şikayet etme, engelleme ve moderasyon araçları sayesinde saygılı bir küresel etkileşim ortamı korunur.",
        },
        {
          title: "Şeffaf Veri Kontrolü",
          desc: "Gizlilik politikamızı istediğin zaman inceleyebilir veya hesap/veri silme talebini doğrudan web üzerinden gönderebilirsin.",
        },
      ],
      privacyLink: "Gizlilik Politikası",
      deleteLink: "Hesap Silme Talebi",
    },
    cta: {
      eyebrow: "Hemen Başla",
      title: "İlk Ülke Damganı Bugün Topla",
      description:
        "Olyvoo'yu indir, rotanı seç ve dil engeli olmadan dünyayla sohbet etmeye başla.",
      secondaryBtn: "Ekranlara Göz At",
    },
    footer: {
      tagline: "180+ ülkeden insanları anlık AI çeviri ve kültürel bağ ile buluşturan sosyal keşif platformu.",
      rights: "Emmedya tarafından geliştirildi",
      features: "Özellikler",
      preview: "Önizleme",
      security: "Güvenlik",
      privacy: "Gizlilik Politikası",
      deleteAccount: "Hesap Silme",
      contactLabel: "İletişim",
    },
    privacy: {
      backHome: "Ana Sayfaya Dön",
      lastUpdated: "Son güncelleme: 26 Aralık 2026",
      title: "Gizlilik Politikası",
      subtitle: "Emmedya · Kurumsal Veri ve Gizlilik Uyumluluğu",
      intro1: "Bu Gizlilik Politikası, Emmedya'nın",
      intro2:
        "uygulaması kapsamında kullanıcı verilerini nasıl topladığını, kullandığını ve koruduğunu açıklar. Uygulamamızı kullanarak bu politikada belirtilen şartları kabul etmiş olursunuz.",
      s1Title: "Topladığımız Bilgiler",
      s1Desc: "Uygulamamız aşağıdaki veri türlerini toplayabilir:",
      s1Items: [
        "E-posta adresi (hesap kaydı ve giriş işlemleri için)",
        "Görünen ad ve profil fotoğrafı",
        "Uygulama içi aktivite ve istatistikler",
        "Uygulama içi satın alma geçmişi",
        "Cihaz bilgileri ve uygulama kullanım verileri (analitik amaçlı)",
      ],
      s2Title: "Bilgilerinizi Nasıl Kullanıyoruz",
      s2Items: [
        "Hesabınızı oluşturmak ve yönetmek",
        "Hesap verilerinizi güvenli şekilde saklamak ve senkronize etmek",
        "Uygulama içi satın alma işlemlerini gerçekleştirmek",
        "Uygulama performansını ve kullanıcı deneyimini iyileştirmek",
        "Yasal yükümlülüklere uymak",
      ],
      s3Title: "Üçüncü Taraf Hizmetler",
      s3Desc: "Uygulamamız aşağıdaki üçüncü taraf hizmetleri kullanmaktadır:",
      s3Firebase: "kimlik doğrulama, veritabanı ve analitik",
      s3Admob: "reklam gösterimi (kullanıcı tercihine bağlı)",
      s3Billing: "uygulama içi satın alımlar",
      s3Footer:
        "Bu hizmetler kendi gizlilik politikaları kapsamında çalışır. Daha fazla bilgi için lütfen inceleyin:",
      s3Link: "Google Gizlilik Politikası",
      s4Title: "Veri Güvenliği",
      s4Desc:
        "Verileriniz şifrelenmiş bağlantılar ve güvenli bulut altyapısı üzerinde saklanır. Yetkisiz erişime, değişikliğe veya ifşaya karşı makul teknik önlemler uygulanmaktadır; ancak hiçbir elektronik iletim veya depolama sistemi %100 güvenli değildir.",
      s5Title: "Çocukların Gizliliği",
      s5Desc:
        "Uygulamamız 13 yaşın altındaki çocuklara yönelik değildir. 13 yaş altındaki çocuklardan bilerek kişisel veri toplamıyoruz. Böyle bir verinin toplandığını fark edersek derhal silinir.",
      s6Title: "Hesap ve Veri Silme",
      s6Desc:
        "Hesabınızla ilişkili tüm verilerin silinmesini aşağıdaki bağlantıyı kullanarak talep edebilirsiniz:",
      deleteOlyvoo: "Olyvoo Hesabını Sil",
      s7Title: "Bu Politikadaki Değişiklikler",
      s7Desc:
        'Bu Gizlilik Politikasını zaman zaman güncelleyebiliriz. Önemli değişiklikler yapıldığında sayfanın üst kısmındaki "Son güncelleme" tarihi revize edilir.',
      s8Title: "İletişim",
      s8Desc:
        "Bu Gizlilik Politikası hakkında sorularınız varsa bizimle iletişime geçebilirsiniz:",
      emailLabel: "E-posta:",
      devLabel: "Geliştirici:",
      copyright: "Emmedya tarafından geliştirilmiştir",
    },
    deleteAccount: {
      backHome: "Ana Sayfaya Dön",
      badge: "Veri Gizliliği ve Uyumluluk",
      titleOlyvoo: "Hesap ve Veri Silme Talebi",
      descOlyvoo:
        "Olyvoo hesabınızı ve ilişkili kişisel verilerinizi kalıcı olarak silmek için aşağıdaki doğrulama formunu doldurun.",
      titleKelime: "Kelime Simyası: Harf Birleştir – Hesap Silme",
      descKelime1: "Lütfen",
      descKelime2:
        "hesabınızı ve ilişkili kişisel verilerinizi kalıcı olarak silmek için aşağıdaki doğrulama formunu doldurun.",
      infoTitle: "Hesabınız silindiğinde ne olur?",
      infoItems: [
        "Profiliniz, fotoğraflarınız, eşleşmeleriniz ve sohbet geçmişiniz kalıcı olarak silinir.",
        "Uygulama içi ilerlemeniz, bakiyeleriniz ve aktif haklarınız geri döndürülemez şekilde sıfırlanır.",
        "Talepler doğrulandıktan sonra en geç 30 gün içinde tamamlanır.",
      ],
      usernameLabel: "Görünen Ad / Kullanıcı Adı",
      usernamePlaceholder: "Örn: emre_99",
      emailLabel: "Kayıtlı E-posta Adresi",
      emailPlaceholder: "ornek@eposta.com",
      scopeLabel: "Talep Kapsamı",
      scopes: [
        {
          id: "full_delete",
          title: "Tüm Hesabı ve Verileri Kalıcı Olarak Sil",
          desc: "Hesabımı tamamen kapat ve tüm kişisel verilerimi sil.",
        },
        {
          id: "data_only",
          title: "Yalnızca Aktivite ve Sohbet Verilerini Temizle",
          desc: "Hesabım açık kalsın ancak geçmişimi ve kişisel verilerimi sıfırla.",
        },
      ],
      reasonLabel: "Ayrılma Nedeni",
      reasons: [
        "Uygulamayı artık kullanmıyorum",
        "Gizlilik ve veri güvenliği tercihleri",
        "Yeni bir hesapla sıfırdan başlamak istiyorum",
        "Teknik sorunlar veya performans",
        "Diğer",
      ],
      msgLabel: "Ek Açıklama veya Kullanıcı ID (isteğe bağlı)",
      msgPlaceholder:
        "Hesabınızı daha hızlı doğrulamamız için varsa Kullanıcı ID bilginizi veya ek notunuzu yazabilirsiniz...",
      confirmCheckbox:
        "Bu işlemin kalıcı olduğunu, geri alınamayacağını ve tüm hesap verilerimin, eşleşmelerimin ve bakiyelerimin kalıcı olarak silineceğini anlıyor ve onaylıyorum.",
      submitBtn: "Silme Talebini Gönder",
      submittingBtn: "Talep Gönderiliyor...",
      errorMsg:
        "Talebiniz gönderilirken bir hata oluştu. Lütfen tekrar deneyin.",
      cooldownMsg:
        "Güvenlik nedeniyle lütfen yeni bir talep göndermeden önce birkaç saniye bekleyin.",
      receivedTitle: "Silme Talebiniz Alındı",
      receivedDesc:
        "Talebiniz Veri Koruma Ekibimize (support@olyvoo.net) iletildi. En geç 30 gün içinde işleme alınacaktır.",
      refLabel: "Referans Kodu",
      summaryAccount: "Hesap E-postası",
      summaryScope: "İşlem Kapsamı",
      newRequestBtn: "Yeni Talep Oluştur",
      policyNote:
        "Bu sayfa Google Play ve App Store Hesap Silme Politikası gerekliliklerine uyum amacıyla sunulmaktadır.",
      devBy: "Emmedya tarafından geliştirilmiştir",
    },
  },
  en: {
    nav: {
      subtitle: "Global Discovery",
      home: "Home",
      features: "Features",
      preview: "Preview",
      security: "Security",
      download: "Download",
      cta: "Download App",
    },
    hero: {
      badge: "180+ Countries · Live AI Translation",
      titlePart1: "Connect Across Borders,",
      titleHighlight: "Discover Cultures.",
      description:
        "Meet people worldwide through a live flight radar, instant AI translation, cultural nuance cards, and your collectible digital travel passport.",
      viewPreview: "Explore Screens",
      stat1Value: "180+",
      stat1Label: "Countries Connected",
      stat2Value: "AI",
      stat2Label: "Cultural Nuance Engine",
      stat3Value: "Passport",
      stat3Label: "Country Stamps & Miles",
      routeTag: "LIVE MATCH",
      routeFrom: "LHR",
      routeTo: "TYO",
      routeMeta: "8,960 km · Connected in 3 sec",
      trHead: "LIVE TRANSLATION",
      trPair: "IT → EN",
      trOrig: "“In bocca al lupo!”",
      trDst: "“Good luck!”",
      frameLabel: "Authentic Olyvoo Interface",
    },
    features: {
      eyebrow: "Why Olyvoo?",
      title: "More Than Chat — A Real Cultural Bridge",
      subtitle:
        "Have natural, safe, and memorable conversations across 180+ countries without learning a second language.",
      nuanceCard: {
        eyebrow: "Interactive AI Demo",
        title: "Instant Translation & Cultural Nuance",
        desc: "Click any idiom below to see how Olyvoo goes beyond word-for-word translation to explain real cultural context.",
        originalLabel: "Original Phrase",
        literalLabel: "Literal Meaning",
        meaningLabel: "Cultural Meaning",
        idioms: [
          {
            lang: "IT → EN",
            country: "Italy",
            phrase: "In bocca al lupo!",
            literal: "“Into the wolf's mouth!”",
            translated: "“Good luck!”",
            note: "A warm Italian wish spoken before a flight, exam, or big moment.",
          },
          {
            lang: "JP → EN",
            country: "Japan",
            phrase: "頑張って! (Ganbatte!)",
            literal: "“Hang in there!”",
            translated: "“Do your very best!”",
            note: "A heartfelt Japanese expression cheering on someone's effort and perseverance.",
          },
          {
            lang: "FR → EN",
            country: "France",
            phrase: "C'est la vie.",
            literal: "“That is life.”",
            translated: "“That's just how life goes.”",
            note: "Used with warmth and acceptance when things don't go strictly as planned.",
          },
        ],
      },
      radarCard: {
        eyebrow: "Live Flight Radar",
        title: "180+ Country Routes",
        desc: "Pick your target destination or launch a global random route to connect in seconds.",
        codes: ["GB", "IT", "JP", "US", "DE", "FR", "BR", "KR"],
        stat: "3s avg match time",
      },
      passportCard: {
        eyebrow: "Digital Travel Passport",
        title: "Collect Stamps Worldwide",
        desc: "Every culture you chat with stamps your passport, adds miles, and builds a shareable card.",
        progressLabel: "14 / 195 countries stamped",
        continentsLabel: "4 Continents",
        milesBadge: "+350 Miles",
      },
      exploreCard: {
        eyebrow: "Global Explore Feed",
        title: "Global Moments, One Feed",
        desc: "Filter traveler stories by mood, double-tap to like, and read captions auto-translated.",
        moods: ["All", "Travel", "Coffee", "Nature"],
        caption: "“Autumn leaves glistening in Kyoto gardens after rain.”",
        likes: "248 Likes",
      },
      rewardsCard: {
        eyebrow: "Leaderboard & VIP",
        title: "Lucky Wheel, Ranks & VIP",
        desc: "Spin free daily for bonus coins, climb global charts, and unlock unlimited route filters.",
        perks: [
          "Country & gender route filters",
          "See who viewed your profile",
          "Unlimited AI Cultural Nuance",
        ],
      },
    },
    preview: {
      eyebrow: "Real App Interface",
      title: "Explore Every Olyvoo Screen",
      subtitle:
        "Switch between all 6 live showcase screens — from the flight radar to AI nuance cards and VIP perks.",
      screens: [
        {
          id: "01",
          shortTitle: "Live Radar",
          title: "Home & Live Flight Radar",
          desc: "Choose from 180+ destinations, track live online travelers, and launch the matching radar with one tap.",
          bullets: ["Global or country route picker", "Live online radar arc map", "Quick gender selector"],
          src: "/showcase/en/01.jpg",
        },
        {
          id: "02",
          shortTitle: "AI Translate",
          title: "Chat, Instant Translation & Nuance",
          desc: "Photos, voice messages, and text translate in real time while idioms reveal hidden cultural insights.",
          bullets: ["Two-way instant translation", "Cultural Nuance insight cards", "Voice messages & photo sharing"],
          src: "/showcase/en/02.jpg",
        },
        {
          id: "03",
          shortTitle: "Explore",
          title: "Global Explore Feed",
          desc: "Browse traveler moments from cities around the world, filter by mood, and engage across languages.",
          bullets: ["Feed & 2-column gallery toggle", "Mood-based filtering", "Auto-translated captions"],
          src: "/showcase/en/03.jpg",
        },
        {
          id: "04",
          shortTitle: "Passport",
          title: "Digital Travel Passport",
          desc: "Every country you connect with adds a gold-framed stamp and miles to your shareable passport card.",
          bullets: ["Automatic country stamps", "Miles & continent progress", "Story-ready share card"],
          src: "/showcase/en/04.jpg",
        },
        {
          id: "05",
          shortTitle: "Leaderboard",
          title: "Global Leaderboard",
          desc: "Earn travel miles across weekly and all-time charts to reach the podium locally and globally.",
          bullets: ["Weekly & all-time rankings", "Country or global filter", "Weekly coin rewards"],
          src: "/showcase/en/05.jpg",
        },
        {
          id: "06",
          shortTitle: "Wheel & VIP",
          title: "Daily Lucky Wheel & VIP Perks",
          desc: "Spin free every day for jackpot coins and upgrade to Premium or VIP for unlimited filters.",
          bullets: ["Free daily spin", "1,000-coin jackpot slice", "VIP badge & advanced filters"],
          src: "/showcase/en/06.jpg",
        },
      ],
    },
    security: {
      eyebrow: "Security & Privacy",
      title: "Protected at Every Layer",
      subtitle:
        "Built with Cloudflare edge security, encrypted HTTPS delivery, and transparent store-compliant data controls.",
      cards: [
        {
          title: "Encrypted Delivery & HSTS",
          desc: "All traffic is secured with Cloudflare TLS/HSTS and hardened security headers (CSP, X-Frame-Options, nosniff).",
        },
        {
          title: "Active Community Safety",
          desc: "In-app reporting, blocking, and moderation tools help keep conversations respectful across every country.",
        },
        {
          title: "Transparent Data Control",
          desc: "Review our Privacy Policy or submit an account and data deletion request directly from the web at any time.",
        },
      ],
      privacyLink: "Privacy Policy",
      deleteLink: "Delete Account",
    },
    cta: {
      eyebrow: "Get Started",
      title: "Collect Your First Stamp Today",
      description:
        "Download Olyvoo, set your route, and start speaking across borders with zero language barriers.",
      secondaryBtn: "Browse Screens",
    },
    footer: {
      tagline: "Next-generation global social discovery connecting 180+ countries with live AI translation.",
      rights: "Developed by Emmedya",
      features: "Features",
      preview: "Preview",
      security: "Security",
      privacy: "Privacy Policy",
      deleteAccount: "Delete Account",
      contactLabel: "Contact",
    },
    privacy: {
      backHome: "Back to Home",
      lastUpdated: "Last updated: December 26, 2026",
      title: "Privacy Policy",
      subtitle: "Emmedya · Corporate Data & Privacy Compliance",
      intro1:
        "This Privacy Policy describes how Emmedya collects, uses, and protects user data within the",
      intro2:
        "application. By using our application, you agree to the terms described in this policy.",
      s1Title: "Information We Collect",
      s1Desc: "Our application may collect the following types of data:",
      s1Items: [
        "Email address (used for account registration and sign-in)",
        "Display name and profile photo",
        "In-app activity and statistics",
        "In-app purchase history",
        "Device information and app usage data (for analytics purposes)",
      ],
      s2Title: "How We Use Your Information",
      s2Items: [
        "Creating and managing your account",
        "Securely storing and synchronizing your account data",
        "Processing in-app purchase transactions",
        "Improving app performance and user experience",
        "Complying with legal obligations",
      ],
      s3Title: "Third-Party Services",
      s3Desc: "Our application uses the following third-party services:",
      s3Firebase: "authentication, database, and analytics",
      s3Admob: "ad delivery (optional, based on user preference)",
      s3Billing: "in-app purchases",
      s3Footer:
        "These services operate under their own privacy policies. For more details, please review the",
      s3Link: "Google Privacy Policy",
      s4Title: "Data Security",
      s4Desc:
        "Your data is transmitted over encrypted connections and protected on secure cloud infrastructure. Reasonable technical measures are in place against unauthorized access or disclosure. However, no electronic transmission method is 100% secure.",
      s5Title: "Children's Privacy",
      s5Desc:
        "Our application is not directed at children under the age of 13. We do not knowingly collect personal data from children under 13. If we become aware that such data has been collected, it will be deleted immediately.",
      s6Title: "Account & Data Deletion",
      s6Desc:
        "You may request the deletion of all data associated with your account using the page below:",
      deleteOlyvoo: "Delete Olyvoo Account",
      s7Title: "Changes to This Policy",
      s7Desc:
        'We may update this Privacy Policy from time to time. When significant changes are made, the "Last updated" date at the top of this page will be revised.',
      s8Title: "Contact Us",
      s8Desc:
        "If you have any questions about this Privacy Policy, please reach out to us:",
      emailLabel: "Email:",
      devLabel: "Developer:",
      copyright: "Developed by Emmedya",
    },
    deleteAccount: {
      backHome: "Back to Home",
      badge: "Data Privacy & Compliance",
      titleOlyvoo: "Account & Data Deletion Request",
      descOlyvoo:
        "Complete the verification form below to permanently delete your Olyvoo account and associated personal data.",
      titleKelime: "Kelime Simyası: Harf Birleştir – Account Deletion",
      descKelime1: "Complete the verification form below to permanently delete your",
      descKelime2: "account and associated personal data.",
      infoTitle: "What happens when your account is deleted?",
      infoItems: [
        "Your profile, photos, matches, and chat history are permanently erased.",
        "In-app progress, coins, and active benefits are irreversibly reset.",
        "Requests are verified and completed within a maximum of 30 days.",
      ],
      usernameLabel: "Display Name / Username",
      usernamePlaceholder: "e.g. robert_99",
      emailLabel: "Registered Email Address",
      emailPlaceholder: "youremail@example.com",
      scopeLabel: "Request Type",
      scopes: [
        {
          id: "full_delete",
          title: "Delete Entire Account & All Data",
          desc: "Permanently close my account and erase all personal data.",
        },
        {
          id: "data_only",
          title: "Clear Activity & Chat Data Only",
          desc: "Keep my account active but wipe my history and personal data.",
        },
      ],
      reasonLabel: "Reason for Leaving",
      reasons: [
        "I no longer use the application",
        "Privacy and data security concerns",
        "I want to start fresh with a new account",
        "Technical issues or app performance",
        "Other",
      ],
      msgLabel: "Additional Details or User ID (optional)",
      msgPlaceholder:
        "Provide any extra details or in-app User ID to help us locate your account faster...",
      confirmCheckbox:
        "I understand that this action is permanent and irreversible, and all my account data, matches, and balances will be permanently deleted.",
      submitBtn: "Submit Deletion Request",
      submittingBtn: "Sending Request...",
      errorMsg:
        "An error occurred while sending your request. Please try again.",
      cooldownMsg:
        "For security, please wait a few seconds before submitting another request.",
      receivedTitle: "Deletion Request Submitted",
      receivedDesc:
        "Your request has been forwarded to our Data Protection Team (support@olyvoo.net). It will be processed within 30 days.",
      refLabel: "Reference ID",
      summaryAccount: "Account",
      summaryScope: "Request Scope",
      newRequestBtn: "Submit Another Request",
      policyNote:
        "This page is provided to comply with Google Play and App Store Account Deletion Policies.",
      devBy: "Developed by Emmedya",
    },
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("olyvoo_lang");
      if (saved === "tr" || saved === "en") return saved;
    } catch (e) {}
    return "tr";
  });

  useEffect(() => {
    try {
      localStorage.setItem("olyvoo_lang", lang);
      document.documentElement.lang = lang;
    } catch (e) {}
  }, [lang]);

  const t = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
