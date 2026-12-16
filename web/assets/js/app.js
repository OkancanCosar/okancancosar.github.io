// =========================================================================
// 1. SINGLE SOURCE OF TRUTH: COMPLETE BILINGUAL CV DATA (TR & EN)
// =========================================================================
const cvData = {
  common: {
    name: "Okancan Coşar",
    phone: "+90 552 322 2866",
    email: "okancancosar@gmail.com",
    linkedin: "https://linkedin.com/in/okancancosar",
    linkedinLabel: "linkedin.com/in/okancancosar",
    github: "https://github.com/okancancosar",
    githubLabel: "github.com/okancancosar",
    skills: {
      languages_frameworks: ["React Native", "TypeScript", "JavaScript (ES6+)", "Node.js", "Swift", "Kotlin", "Lynx.js"],
      architecture_state: [
        "Component Architecture",
        "Reusable Components",
        "Zustand",
        "Redux",
        "TanStack Query (React Query)",
        "React Navigation",
        "Responsive Layouts",
        "Mobile UI/UX Principles",
        "Asynchronous Data Flows"
      ],
      platform_native: [
        "iOS",
        "Android",
        "Expo",
        "EAS (Expo Application Services)",
        "Native Modules",
        "Android Auto",
        "Apple CarPlay",
        "iOS Live Activity",
        "Push Notifications",
        "Deep Linking",
        "Universal / App Links"
      ],
      api_observability: [
        "RESTful APIs",
        "Socket.IO",
        "Firebase (Analytics, Crashlytics, App Distribution)",
        "Sentry",
        "Google Analytics 4 (GA4)"
      ],
      devops_release: [
        "Git",
        "GitHub Actions",
        "CI/CD Pipelines",
        "Over-The-Air (OTA) Updates",
        "App Store & Google Play Release Processes",
        "TestFlight",
        "Google Play Testing Tracks",
        "CodePush",
        "Debugging",
        "Profiling",
        "Performance Optimization",
        "Code Review",
        "Docker"
      ]
    }
  },
  tr: {
    title: "Kıdemli React Native Geliştirici | iOS & Android Mobil Mühendisi",
    location: "İzmir, Türkiye",
    focus: "Performanslı ve crash-free uygulamalar, Native Modules entegrasyonları, CI/CD & OTA",
    summary:
      "8+ yıllık mobil uygulama geliştirme deneyimine sahip; React Native, TypeScript ve JavaScript ile çoklu platform (iOS ve Android) uygulamalar geliştiren Kıdemli React Native Geliştirici. Yeniden kullanılabilir bileşen mimarisi (Component Architecture), modern durum yönetimi (Zustand, Redux, TanStack Query / React Query), asenkron veri akışları, RESTful API entegrasyonları ile mobil uygulama performans optimizasyonu, hata ayıklama (Debugging/Profiling) ve kararlılık süreçlerinde uçtan uca deneyime sahibim. Native Modüller (Swift/Kotlin) aracılığıyla derin platform entegrasyonları (Android Auto, Apple CarPlay, iOS Live Activity) ile CI/CD ve Over-The-Air (OTA) yayın süreçlerini yönetmekteyim.",
    skillLabels: {
      languages_frameworks: "Diller & Framework'ler",
      architecture_state: "Mobil Mimari & Durum Yönetimi",
      platform_native: "Platform & Native Yetkinlikler",
      api_observability: "API, İzleme & Analitik",
      devops_release: "DevOps, CI/CD & Yayın Süreçleri"
    },
    experience: [
      {
        id: "mythos",
        hash: "9f4a2c1",
        branch: "HEAD -> main",
        isHead: true,
        company: "Mythos Cards",
        role: "React Native Geliştirici (React Native Developer)",
        period: "Ocak 2026 – Günümüz",
        location: "İzmir, Türkiye",
        tags: ["React Native", "TypeScript", "iOS Live Activity", "Swift", "Zustand", "TanStack Query", "GitHub Actions", "OTA", "GA4"],
        bullets: [
          "React Native ve TypeScript kullanarak iOS ve Android platformları için ölçeklenebilir, yüksek performanslı mobil uygulama özellikleri geliştirmekte; ürün tasarımlarını (wireframe) responsive mobile UI/UX standartlarına uygun şekilde hayata geçirmekteyim.",
          "Canlı müzayede (auction) deneyimi için Swift ActivityKit tabanlı iOS Live Activity ve Dynamic Island entegrasyonunu geliştirerek anlık teklif, geri sayım ve açık artırma durumunun kilit ekranından takip edilmesini sağladım.",
          "API önbellekleme (caching), asenkron veri akışları ve uygulama tepkiselliğini optimize etmek amacıyla Zustand ve TanStack Query (React Query) tabanlı modern State Management mimarileri kurguladım.",
          "GitHub Actions ile otomatize edilmiş CI/CD ve Over-The-Air (OTA) güncelleme entegrasyonu kurarak mağaza onay süreçlerini beklemeden hızlı hata düzeltmeleri ve yeni özellik dağıtımları sağladım.",
          "Kullanıcı etkileşimini artırmak için Push Notifications, Deep Linking, Firebase ve Google Analytics 4 (GA4) entegrasyonlarını tamamladım; TestFlight, App Store ve Google Play yayın süreçlerini yönetmekteyim."
        ]
      },
      {
        id: "kocdigital",
        hash: "7b8e104",
        branch: "feat/automotive-bridge",
        company: "KoçDigital (Wat Mobilite Projesi)",
        role: "React Native Geliştirici (React Native Developer)",
        period: "Eylül 2023 – Ocak 2026",
        location: "İzmir, Türkiye",
        tags: ["React Native", "Swift", "Kotlin", "Apple CarPlay", "Android Auto", "Firebase"],
        bullets: [
          "Wat Mobilite elektrikli araç şarj uygulamasının iOS ve Android sürümlerinde çekirdek modüllerin mimarisini, bakımını ve RESTful API entegrasyonlarını yüksek performans ve kararlılık odağıyla yürüttüm.",
          "Özel Native Modüller ve platform köprüleri (Swift/Kotlin) geliştirerek Android Auto ve Apple CarPlay araç içi entegrasyonlarını uçtan uca hayata geçirdim.",
          "Firebase Analytics ve Firebase App Distribution entegrasyonlarıyla QA test dağıtım kanallarını (Testing Tracks) iyileştirerek sürüm döngülerini hızlandırdım.",
          "Ürün, UI/UX tasarım, backend ve QA ekipleriyle yakın iş birliği içinde çalışarak platforma özgü performans darboğazlarını ve hataları giderdim."
        ]
      },
      {
        id: "enfotek",
        hash: "5c3d91a",
        branch: "erp-cross-platform",
        company: "Enfotek Yazılım",
        role: "React Native Geliştirici (React Native Developer)",
        period: "Ağustos 2021 – Eylül 2023",
        location: "İzmir, Türkiye",
        tags: ["React Native", "Expo", "Reusable Components", "iOS/Android/Web", "Profiling"],
        bullets: [
          "React Native ve Expo altyapısını kullanarak kurumsal ERP sistemlerini destekleyen yeniden kullanılabilir arayüz bileşenleri (Reusable Components) geliştirdim ve tek kod tabanından iOS, Android ve web çıkışları sağladım.",
          "Farklı ekran boyutları için responsive layout uyumluluğu, asenkron veri akışı yönetimi ve profiling/debugging tabanlı performans optimizasyonları gerçekleştirdim."
        ]
      },
      {
        id: "simternet",
        hash: "4a1f80e",
        branch: "release/knowizz",
        company: "Simternet Inc.",
        role: "React Native Geliştirici (React Native Developer)",
        period: "Haziran 2021 – Temmuz 2021",
        location: "İzmir, Türkiye",
        tags: ["React Native", "Native Build", "App Store Release"],
        bullets: [
          "React Native ile geliştirilen Knowizz mobil uygulamasının paket güncellemelerini, native derleme yapılandırmalarını ve App Store sürüm yayın süreçlerini tamamladım."
        ]
      },
      {
        id: "aruna",
        hash: "3e7b2c9",
        branch: "ota/codepush",
        company: "Aruna Yazılım",
        role: "React Native Geliştirici (React Native Developer)",
        period: "Eylül 2019 – Mayıs 2021",
        location: "İzmir, Türkiye",
        tags: ["React Native", "Redux", "Sentry", "CodePush (OTA)", "ERP"],
        bullets: [
          "ERP yazılımlarıyla entegre çalışan Android mobil uygulamalarını React Native ile geliştirdim; Redux ile durum yönetimi (State Management) ve Sentry ile gerçek zamanlı hata/çökme izleme (Crash Reporting) süreçlerini kurguladım.",
          "CodePush ile canlı güncelleme (OTA) altyapısını devreye alarak hata düzeltmelerinin ve yeni özelliklerin kullanıcılara kesintisiz ulaşmasını sağladım."
        ]
      },
      {
        id: "ava",
        hash: "2d0a5f3",
        branch: "native-automotive",
        company: "AVA Araba Akıllandırma Sistemleri",
        role: "Mobil Uygulama Geliştirici (Mobile Application Developer)",
        period: "Haziran 2018 – Mart 2019",
        location: "İzmir, Türkiye",
        tags: ["Native Android", "In-Vehicle Launcher", "AI Assistant"],
        bullets: [
          "Araç içi multimedya sistemleri için native Android ana ekran (launcher) uygulaması AVA'yı geliştirerek yapay zekâ destekli sürüş asistanı deneyimini düşük gecikmeli ve sezgisel bir arayüzle sundum."
        ]
      },
      {
        id: "kodpit",
        hash: "1a9c4b0",
        branch: "native-roots",
        company: "Kodpit Yazılım A.Ş.",
        role: "Mobil Uygulama Geliştirici (Mobile Application Developer)",
        period: "Temmuz 2015 – Eylül 2016",
        location: "Denizli, Türkiye",
        tags: ["Native Mobile", "Cross-Platform Migration", "Velibis"],
        bullets: [
          "Okul öncesi veli bilgilendirme sistemi Velibis projesinde öğretmen ve yönetici uygulamalarını native olarak geliştirdim; ardından uygulamaları çoklu platform (cross-platform) mimarisine taşıdım."
        ]
      }
    ],
    education: {
      degree: "Bilgisayar Mühendisliği (Lisans)",
      school: "Pamukkale Üniversitesi",
      location: "Denizli, Türkiye",
      period: "2012 – 2018"
    },
    languages: [
      { name: "Türkçe", level: "Ana Dil" },
      { name: "İngilizce", level: "İş Kullanımına Uygun Seviye – B1/B2" }
    ],
    ui: {
      printBtn: "PDF / Yazdır",
      themeDark: "Koyu",
      themeLight: "Açık",
      inputPlaceholder: "Komut yazın (örn: inspect --native, help) veya Tab'a basın...",
      bootLoading: "⠋ React Native Bridge & Metro ortamı hazırlanıyor...",
      bootReady: "✔ React Native Bridge & Metro ortamı hazır",
      widgetTitle: "Native Bridge & Canlı Önizleme",
      widgetSub: "Swift/Kotlin modülleri, araç içi arayüzler ve OTA yayın hattı.",
      statMobLabel: "Mobil Deneyim",
      statMobVal: "8+ Yıl",
      statLocLabel: "Konum",
      statLocVal: "İzmir, TR",
      statLocSub: "iOS & Android",
      copyEmail: "E-posta kopyalandı",
      copyPhone: "Telefon kopyalandı",
      copyBtn: "Kopyala",
      openBtn: "Aç ↗",
      detailsToggle: "Detaylar",
      showAllHint: "Tüm 7 rolü görmek için tıklayın: git log --career --all",
      careerSubRecent: "Son 5 rol gösteriliyor — detaylar için şirkete tıklayın",
      careerSubAll: "Tüm kariyer geçmişi (7 commit) — 2015'ten günümüze",
      nativeTitle: "Native Bridge & Derin Platform Entegrasyonları",
      nativeMythosDesc: "Mythos Cards uygulamasında canlı müzayede (auction) takibi için Swift ActivityKit tabanlı iOS Live Activity & Dynamic Island entegrasyonunu geliştirdim.",
      nativeCard1Desc: "Wat Mobilite elektrikli araç şarj uygulamasında özel Swift/Kotlin Native Modüller geliştirerek Android Auto ve Apple CarPlay araç içi entegrasyonlarını uçtan uca hayata geçirdim.",
      nativeCard2Desc: "Araç içi multimedya sistemleri için native Android ana ekran (launcher) uygulaması AVA'yı geliştirerek yapay zekâ destekli sürüş asistanı deneyimini düşük gecikmeli bir arayüzle sundum.",
      previewLive: "Live Activity Önizle →",
      previewCar: "CarPlay / Auto Önizle →",
      pipeStart: "▶ CI/CD & OTA Yayın Hattı Başlatılıyor...",
      pipeDone: "✨ Tüm dağıtım ve izleme adımları başarıyla tamamlandı.",
      pipeSteps: [
        "GitHub Actions workflow tetiklendi (main branch)",
        "TypeScript & Component Architecture kontrolleri geçti",
        "EAS / Native Build (iOS & Android) derlemesi tamamlandı",
        "TestFlight & Google Play Testing Tracks dağıtımı hazır",
        "OTA / CodePush JS bundle yayını aktif edildi",
        "Sentry & Firebase Crashlytics canlı izleme sağlıklı"
      ],
      eduTitle: "Eğitim",
      langTitle: "Yabancı Dil",
      contactTitle: "İletişim Bilgileri",
      helpTitle: "Kullanılabilir Komutlar (çalıştırmak için tıklayın):",
      cmdNotFound: "zsh: komut bulunamadı:",
      cmdHint: "Kullanılabilir komutlar için help yazın.",
      clearedMsg: "Terminal temizlendi. Başlamak için whoami veya help yazabilirsiniz.",
      guiSummary: "Profesyonel Özet",
      guiHighlights: "Öne Çıkan Native & Platform Köprüleri",
      guiExperience: "İş Deneyimi (7 Rol)",
      guiSkills: "Teknik Yetkinlikler",
      guiEduLang: "Eğitim & Yabancı Dil",
      liveAuctionSub: "Swift ActivityKit • Canlı Müzayede",
      liveActive: "Müzayede Aktif",
      livePaused: "Duraklatıldı",
      livePauseBtn: "⏸ Duraklat",
      liveResumeBtn: "▶ Devam Et",
      liveBidBtn: "+ Teklif Simüle Et",
      liveRemaining: "kaldı",
      carTitle: "Araç İçi Şablon (CarPlay / Auto)",
      carNote: "KoçDigital Wat Mobilite (CarPlay & Android Auto) ve AVA native Android launcher tecrübesi.",
      otaTitle: "Yayın & OTA Durumu",
      otaPushBtn: "🚀 OTA Güncelleme Simüle Et",
      otaPushedToast: "Yeni OTA bundle yayına alındı",
      helpRows: [
        ["whoami", "Profil özeti, deneyim istatistikleri ve hızlı bağlantılar"],
        ["inspect --native", "Swift/Kotlin Native Modüller, CarPlay, Android Auto & Live Activity"],
        ["git log --career", "Son kariyer adımlarını etkileşimli Git grafiğinde göster"],
        ["git log --career --all", "2015'ten günümüze tüm 7 rolü listele"],
        ["cat package.json", "Tüm teknik yetkinlikleri package.json formatında incele"],
        ["run pipeline", "GitHub Actions, EAS & OTA yayın hattını canlı simüle et"],
        ["about --edu", "Eğitim ve yabancı dil bilgileri"],
        ["contact", "Tek tıkla kopyalanan e-posta, telefon ve sosyal bağlantılar"],
        ["theme dark / light", "Koyu ve açık tema arasında geçiş yap"],
        ["lang tr / en", "Türkçe ve İngilizce arasında anlık geçiş yap"],
        ["gui", "İK ve yöneticiler için klasik GUI görünümüne geç"],
        ["clear", "Terminal ekranını temizle"]
      ]
    }
  },
  en: {
    title: "Senior React Native Developer | iOS & Android Mobile Engineer",
    location: "Izmir, Turkey",
    focus: "High-performance & crash-free apps, Native Modules integrations, CI/CD & OTA",
    summary:
      "Senior React Native Developer with 8+ years of mobile application development experience building cross-platform (iOS and Android) applications with React Native, TypeScript, and JavaScript. End-to-end expertise in reusable Component Architecture, modern State Management (Zustand, Redux, TanStack Query / React Query), asynchronous data flows, RESTful API integrations, mobile performance optimization, debugging/profiling, and app stability. Experienced in deep platform integrations via Native Modules (Swift/Kotlin)—including Android Auto, Apple CarPlay, and iOS Live Activity—as well as CI/CD and Over-The-Air (OTA) release processes.",
    skillLabels: {
      languages_frameworks: "Languages & Frameworks",
      architecture_state: "Mobile Architecture & State",
      platform_native: "Platform & Native Capabilities",
      api_observability: "API, Monitoring & Analytics",
      devops_release: "DevOps, CI/CD & Release Processes"
    },
    experience: [
      {
        id: "mythos",
        hash: "9f4a2c1",
        branch: "HEAD -> main",
        isHead: true,
        company: "Mythos Cards",
        role: "React Native Developer",
        period: "Jan 2026 – Present",
        location: "Izmir, Turkey",
        tags: ["React Native", "TypeScript", "iOS Live Activity", "Swift", "Zustand", "TanStack Query", "GitHub Actions", "OTA", "GA4"],
        bullets: [
          "Developing scalable, high-performance mobile app features for iOS and Android with React Native and TypeScript, translating product wireframes into responsive mobile UI/UX.",
          "Built a Swift ActivityKit-powered iOS Live Activity & Dynamic Island integration for real-time auctions, enabling users to track live bids, countdowns, and auction status directly from the lock screen.",
          "Architected modern State Management using Zustand and TanStack Query (React Query) to optimize API caching, asynchronous data flows, and app responsiveness.",
          "Built automated CI/CD pipelines with GitHub Actions and integrated Over-The-Air (OTA) updates for fast hotfixes and feature deployments without waiting for store reviews.",
          "Implemented Push Notifications, Deep Linking, Firebase, and Google Analytics 4 (GA4) to boost user engagement; managing TestFlight, App Store, and Google Play release pipelines."
        ]
      },
      {
        id: "kocdigital",
        hash: "7b8e104",
        branch: "feat/automotive-bridge",
        company: "KoçDigital (Wat Mobility Project)",
        role: "React Native Developer",
        period: "Sep 2023 – Jan 2026",
        location: "Izmir, Turkey",
        tags: ["React Native", "Swift", "Kotlin", "Apple CarPlay", "Android Auto", "Firebase"],
        bullets: [
          "Owned core module architecture, maintenance, and RESTful API integrations for the Wat Mobility EV charging app on iOS and Android, prioritizing performance and stability.",
          "Built custom Native Modules and platform bridges (Swift/Kotlin) to deliver end-to-end Android Auto and Apple CarPlay in-vehicle integrations.",
          "Improved QA testing distribution channels (Testing Tracks) via Firebase Analytics and Firebase App Distribution, accelerating release cycles.",
          "Partnered closely with Product, UI/UX, Backend, and QA teams to diagnose and resolve platform-specific performance bottlenecks and defects."
        ]
      },
      {
        id: "enfotek",
        hash: "5c3d91a",
        branch: "erp-cross-platform",
        company: "Enfotek Yazılım",
        role: "React Native Developer",
        period: "Aug 2021 – Sep 2023",
        location: "Izmir, Turkey",
        tags: ["React Native", "Expo", "Reusable Components", "iOS/Android/Web", "Profiling"],
        bullets: [
          "Developed reusable UI components supporting enterprise ERP systems using React Native and Expo, shipping iOS, Android, and web targets from a unified codebase.",
          "Delivered responsive layout compatibility across device sizes, managed asynchronous data flows, and executed profiling/debugging-based performance optimizations."
        ]
      },
      {
        id: "simternet",
        hash: "4a1f80e",
        branch: "release/knowizz",
        company: "Simternet Inc.",
        role: "React Native Developer",
        period: "Jun 2021 – Jul 2021",
        location: "Izmir, Turkey",
        tags: ["React Native", "Native Build", "App Store Release"],
        bullets: [
          "Completed dependency upgrades, native build configurations, and App Store release management for the Knowizz React Native mobile application."
        ]
      },
      {
        id: "aruna",
        hash: "3e7b2c9",
        branch: "ota/codepush",
        company: "Aruna Yazılım",
        role: "React Native Developer",
        period: "Sep 2019 – May 2021",
        location: "Izmir, Turkey",
        tags: ["React Native", "Redux", "Sentry", "CodePush (OTA)", "ERP"],
        bullets: [
          "Built ERP-integrated Android mobile applications with React Native; established Redux state management and real-time crash reporting with Sentry.",
          "Deployed live Over-The-Air (OTA) update infrastructure using CodePush to deliver fixes and new features seamlessly without user friction."
        ]
      },
      {
        id: "ava",
        hash: "2d0a5f3",
        branch: "native-automotive",
        company: "AVA Araba Akıllandırma Sistemleri",
        role: "Mobile Application Developer",
        period: "Jun 2018 – Mar 2019",
        location: "Izmir, Turkey",
        tags: ["Native Android", "In-Vehicle Launcher", "AI Assistant"],
        bullets: [
          "Developed AVA, a native Android home screen launcher for in-vehicle multimedia systems, providing a low-latency, intuitive AI-assisted driving interface."
        ]
      },
      {
        id: "kodpit",
        hash: "1a9c4b0",
        branch: "native-roots",
        company: "Kodpit Yazılım A.Ş.",
        role: "Mobile Application Developer",
        period: "Jul 2015 – Sep 2016",
        location: "Denizli, Turkey",
        tags: ["Native Mobile", "Cross-Platform Migration", "Velibis"],
        bullets: [
          "Built native teacher and administrator apps for the Velibis preschool parent communication platform, and later migrated the apps to a cross-platform architecture."
        ]
      }
    ],
    education: {
      degree: "B.Sc. in Computer Engineering",
      school: "Pamukkale University",
      location: "Denizli, Turkey",
      period: "2012 – 2018"
    },
    languages: [
      { name: "Turkish", level: "Native" },
      { name: "English", level: "Working Proficiency – B1/B2" }
    ],
    ui: {
      printBtn: "PDF / Print",
      themeDark: "Dark",
      themeLight: "Light",
      inputPlaceholder: "Type a command (e.g. inspect --native, help) or press Tab...",
      bootLoading: "⠋ Initializing React Native Bridge & Metro environment...",
      bootReady: "✔ React Native Bridge & Metro environment ready",
      widgetTitle: "Native Bridge & Live Preview",
      widgetSub: "Swift/Kotlin modules, in-vehicle templates, and OTA pipeline.",
      statMobLabel: "Mobile Exp.",
      statMobVal: "8+ Years",
      statLocLabel: "Location",
      statLocVal: "Izmir, TR",
      statLocSub: "iOS & Android",
      copyEmail: "Email copied",
      copyPhone: "Phone copied",
      copyBtn: "Copy",
      openBtn: "Open ↗",
      detailsToggle: "Details",
      showAllHint: "Click to view all 7 roles: git log --career --all",
      careerSubRecent: "Showing recent 5 roles — click any company to expand",
      careerSubAll: "Full career history (7 commits) — 2015 to Present",
      nativeTitle: "Native Bridge & Deep Platform Integrations",
      nativeMythosDesc: "Built a Swift ActivityKit-powered iOS Live Activity & Dynamic Island integration for Mythos Cards, enabling real-time auction countdowns and bid tracking.",
      nativeCard1Desc: "Built custom Swift/Kotlin Native Modules and platform bridges for the Wat Mobility EV charging app to deliver Android Auto and Apple CarPlay end-to-end.",
      nativeCard2Desc: "Developed AVA, a native Android home screen launcher for in-vehicle multimedia systems, providing a low-latency, intuitive AI-assisted driving interface.",
      previewLive: "Preview Live Activity →",
      previewCar: "Preview CarPlay / Auto →",
      pipeStart: "▶ Starting CI/CD & OTA Release Pipeline...",
      pipeDone: "✨ All deployment and observability checks passed.",
      pipeSteps: [
        "GitHub Actions workflow triggered (main branch)",
        "TypeScript & Component Architecture checks passed",
        "EAS / Native Build (iOS & Android) succeeded",
        "TestFlight & Google Play Testing Tracks ready",
        "OTA / CodePush JS bundle pushed to production",
        "Sentry & Firebase Crashlytics telemetry healthy"
      ],
      eduTitle: "Education",
      langTitle: "Languages",
      contactTitle: "Contact Details",
      helpTitle: "Available Commands (click to execute):",
      cmdNotFound: "zsh: command not found:",
      cmdHint: "Type help to see available commands.",
      clearedMsg: "Terminal cleared. Type whoami or help to get started.",
      guiSummary: "Professional Summary",
      guiHighlights: "Featured Native & Platform Bridges",
      guiExperience: "Work Experience (7 Roles)",
      guiSkills: "Technical Skills",
      guiEduLang: "Education & Languages",
      liveAuctionSub: "Swift ActivityKit • Live Auction",
      liveActive: "Auction Live",
      livePaused: "Paused",
      livePauseBtn: "⏸ Pause",
      liveResumeBtn: "▶ Resume",
      liveBidBtn: "+ Simulate Bid",
      liveRemaining: "left",
      carTitle: "In-Vehicle Template (CarPlay / Auto)",
      carNote: "Built on KoçDigital Wat Mobility (CarPlay & Android Auto) and AVA native Android launcher heritage.",
      otaTitle: "Release & OTA Dashboard",
      otaPushBtn: "🚀 Simulate OTA Push",
      otaPushedToast: "New OTA bundle deployed",
      helpRows: [
        ["whoami", "Profile summary, experience stats, and quick links"],
        ["inspect --native", "Swift/Kotlin Native Modules, CarPlay, Android Auto & Live Activity"],
        ["git log --career", "Show recent career milestones as an interactive Git graph"],
        ["git log --career --all", "List all 7 career roles from 2015 to Present"],
        ["cat package.json", "Inspect full technical stack in package.json format"],
        ["run pipeline", "Live-simulate GitHub Actions, EAS & OTA release flow"],
        ["about --edu", "Education and spoken languages"],
        ["contact", "One-click copy email & phone plus LinkedIn and GitHub"],
        ["theme dark / light", "Switch between Dark and Light themes"],
        ["lang tr / en", "Switch immediately between Turkish and English"],
        ["gui", "Switch to HR-friendly Classic Resume GUI mode"],
        ["clear", "Clear terminal output"]
      ]
    }
  }
};

// =========================================================================
// 2. APPLICATION STATE (PERSISTED THEME & LANGUAGE + DYNAMIC CLI HISTORY)
// =========================================================================
const state = {
  lang: localStorage.getItem('okancan_lang') === 'en' ? 'en' : 'tr',
  theme: localStorage.getItem('okancan_theme') === 'light' ? 'light' : 'dark',
  mode: 'cli',
  widgetTab: 'live',
  // Store rendered terminal entries so language switching re-renders them live
  terminalEntries: [],
  inputHistory: [],
  historyCursor: -1,
  bootComplete: false
};

const availableCommands = [
  'whoami',
  'inspect --native',
  'git log --career',
  'git log --career --all',
  'cat package.json',
  'run pipeline',
  'about --edu',
  'contact',
  'theme dark',
  'theme light',
  'lang tr',
  'lang en',
  'gui',
  'help',
  'clear'
];

// =========================================================================
// 3. HELPERS (CLIPBOARD, TOAST, ESCAPE)
// =========================================================================
function t() {
  return cvData[state.lang];
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function copyText(text, label) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(`${label}: ${text}`);
  } catch (e) {
    showToast(text);
  }
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span style="color: var(--success);">✔</span><span>${escapeHtml(msg)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    setTimeout(() => el.remove(), 250);
  }, 2300);
}

function focusTerminalInput() {
  if (window.getSelection().toString().length === 0) {
    document.getElementById('terminal-input').focus();
  }
}

function scrollTerminalBottom() {
  const out = document.getElementById('terminal-output');
  out.scrollTop = out.scrollHeight;
}

// =========================================================================
// 4. THEME, LANGUAGE & MODE CONTROLLERS
// =========================================================================
function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('okancan_theme', state.theme);
  renderHeaderControls();
}

function toggleTheme() {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
}

function setLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'tr';
  document.documentElement.lang = state.lang;
  localStorage.setItem('okancan_lang', state.lang);
  renderAll();
}

function setMode(mode) {
  state.mode = mode === 'gui' ? 'gui' : 'cli';
  document.getElementById('view-cli').classList.toggle('hidden', state.mode !== 'cli');
  document.getElementById('view-gui').classList.toggle('hidden', state.mode !== 'gui');
  document.getElementById('btn-mode-cli').classList.toggle('active', state.mode === 'cli');
  document.getElementById('btn-mode-gui').classList.toggle('active', state.mode === 'gui');
  if (state.mode === 'cli') {
    setTimeout(() => document.getElementById('terminal-input').focus(), 40);
  }
}

function renderHeaderControls() {
  const ui = t().ui;
  document.getElementById('btn-lang-tr').classList.toggle('active', state.lang === 'tr');
  document.getElementById('btn-lang-en').classList.toggle('active', state.lang === 'en');
  document.getElementById('print-label').textContent = ui.printBtn;
  document.getElementById('terminal-input').placeholder = ui.inputPlaceholder;

  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');
  if (state.theme === 'dark') {
    themeLabel.textContent = ui.themeDark;
    themeIcon.innerHTML = `<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;
  } else {
    themeLabel.textContent = ui.themeLight;
    themeIcon.innerHTML = `<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path stroke-linecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
  }
}

function renderQuickChips() {
  const chips = [
    { cmd: 'whoami', cls: 'c-accent' },
    { cmd: 'inspect --native', cls: 'c-violet' },
    { cmd: 'git log --career', cls: 'c-success' },
    { cmd: 'cat package.json', cls: 'c-amber' },
    { cmd: 'run pipeline', cls: 'c-success' },
    { cmd: 'about --edu', cls: '' },
    { cmd: 'contact', cls: '' },
    { cmd: 'help', cls: '' }
  ];
  document.getElementById('chips-bar').innerHTML = chips
    .map((c) => `<button class="chip ${c.cls}" onclick="runCommand('${c.cmd}')">${c.cmd}</button>`)
    .join('');
}

// =========================================================================
// 5. TERMINAL OUTPUT RENDERING ENGINE (LANGUAGE-REACTIVE)
// =========================================================================
function renderAllTerminalEntries() {
  const out = document.getElementById('terminal-output');
  out.innerHTML = '';
  state.terminalEntries.forEach((entry, idx) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'term-entry';
    wrapper.innerHTML = buildEntryHtml(entry, idx);
    out.appendChild(wrapper);
  });
  scrollTerminalBottom();
}

function buildEchoHtml(cmd) {
  return `
    <div class="cmd-echo">
      <span class="prompt-user">okancan</span><span class="prompt-at">@</span><span class="prompt-host">rn-cli</span>
      <span class="prompt-dir">~ %</span>
      <span class="prompt-cmd">${escapeHtml(cmd)}</span>
    </div>
  `;
}

function buildEntryHtml(entry, idx) {
  const data = t();
  const ui = data.ui;
  const common = cvData.common;

  if (entry.type === 'boot') {
    return `
      <div style="font-size: 12px; color: var(--text-muted);">
        <div><span style="color: var(--success);">$</span> okancancosar</div>
        <div style="color: ${state.bootComplete ? 'var(--success)' : 'var(--text-muted)'}; margin-top: 2px;">
          ${state.bootComplete ? ui.bootReady : ui.bootLoading}
        </div>
      </div>
    `;
  }

  if (entry.type === 'cleared') {
    return `<div style="font-size: 12px; color: var(--text-muted);">${ui.clearedMsg}</div>`;
  }

  const echo = entry.rawCmd ? buildEchoHtml(entry.rawCmd) : '';

  switch (entry.type) {
    case 'whoami': {
      const ascii = [
        "    .-~~-.   ",
        "  .'  ()  '. ",
        " /   .--.   \\",
        "|   ( RN )   |",
        " \\   '--'   /",
        "  '.  ()  .' ",
        "    '-..-'   "
      ].join('\n');

      return echo + `
        <div class="term-box">
          <div class="neofetch-grid">
            <pre class="ascii-badge">${ascii}</pre>
            <div style="flex: 1; min-width: 0;">
              <div style="font-family: var(--font-display); font-size: 18px; font-weight: 700; letter-spacing: -0.01em; color: var(--text-primary);">${common.name}</div>
              <div style="color: var(--accent); font-weight: 600; font-size: 13px; margin-top: 2px;">${data.title}</div>
              <div class="kv-grid">
                <div><span class="kv-label">${state.lang === 'tr' ? 'Konum:' : 'Location:'}</span> <span class="kv-val">${data.location}</span></div>
                <div><span class="kv-label">${state.lang === 'tr' ? 'Odak:' : 'Focus:'}</span> <span class="kv-val">${data.focus}</span></div>
                <div><span class="kv-label">${state.lang === 'tr' ? 'Eğitim:' : 'Education:'}</span> <span class="kv-val">${data.education.school}</span></div>
              </div>
            </div>
          </div>
          <div class="summary-callout">${data.summary}</div>
          <div class="action-row">
            <a class="pill-link" href="${common.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a class="pill-link" href="${common.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <button class="pill-link accent" onclick="copyText('${common.email}', '${ui.copyEmail}')">📋 ${common.email}</button>
          </div>
        </div>
      `;
    }

    case 'inspect-native':
      return echo + `
        <div class="term-box" style="display: flex; flex-direction: column; gap: 12px;">
          <div style="color: var(--violet); font-weight: 700;">⚡ ${ui.nativeTitle} (Swift / Kotlin)</div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
            <div style="background: var(--bg-surface); border: 1px solid var(--success); border-radius: 12px; padding: 14px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <strong style="color: var(--success);">Mythos Cards — Live Activity</strong>
                <span style="font-size: 10.5px; color: var(--success);">iOS Swift</span>
              </div>
              <p style="font-family: var(--font-sans); font-size: 12.5px; color: var(--text-secondary);">${ui.nativeMythosDesc}</p>
            </div>
            <div style="background: var(--bg-surface); border: 1px solid var(--accent); border-radius: 12px; padding: 14px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <strong style="color: var(--accent);">KoçDigital — Wat Mobilite</strong>
                <span style="font-size: 10.5px; color: var(--accent);">iOS &amp; Android</span>
              </div>
              <p style="font-family:var(--font-sans); font-size: 12.5px; color: var(--text-secondary);">${ui.nativeCard1Desc}</p>
            </div>
            <div style="background: var(--bg-surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <strong style="color: var(--amber);">AVA Automotive Launcher</strong>
                <span style="font-size: 10.5px; color: var(--text-muted);">Native Android</span>
              </div>
              <p style="font-family: var(--font-sans); font-size: 12.5px; color: var(--text-secondary);">${ui.nativeCard2Desc}</p>
              <div style="margin-top: 10px; font-size: 11px; color: var(--text-muted);">
                + Expo, EAS, Push Notifications, Deep Linking, Universal / App Links
              </div>
            </div>
          </div>
        </div>
      `;

    case 'git-log': {
      const list = entry.all ? data.experience : data.experience.slice(0, 5);
      const nodes = list
        .map((exp, i) => {
          const detailId = `git-detail-${idx}-${exp.id}`;
          const isOpen = entry.all || i === 0;
          return `
            <div class="git-node">
              ${i < list.length - 1 ? '<span class="git-line"></span>' : ''}
              <span class="git-dot ${exp.isHead ? 'head' : ''}"></span>
              <div class="git-card">
                <button class="git-header" onclick="toggleElement('${detailId}')">
                  <div class="git-meta">
                    <span class="commit-hash">${exp.hash}</span>
                    <span class="branch-tag ${exp.isHead ? 'head' : ''}">${exp.branch}</span>
                    <strong style="font-family: var(--font-display); font-size: 14px; color: var(--text-primary);">${exp.company}</strong>
                  </div>
                  <span style="font-size: 11.5px; color: var(--text-muted);">${exp.period}</span>
                </button>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px; font-size: 12px;">
                  <span style="color: var(--accent);">${exp.role} • ${exp.location}</span>
                  <button onclick="toggleElement('${detailId}')" style="color: var(--text-muted); text-decoration: underline; font-size: 11px;">${ui.detailsToggle}</button>
                </div>
                <ul id="${detailId}" class="git-bullets ${isOpen ? '' : 'hidden'}">
                  ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
                </ul>
              </div>
            </div>
          `;
        })
        .join('');

      return echo + `
        <div style="display: flex; flex-direction: column; gap: 10px;">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--text-muted);">
            <span>${entry.all ? ui.careerSubAll : ui.careerSubRecent}</span>
            ${!entry.all ? `<button onclick="runCommand('git log --career --all')" style="color: var(--accent); text-decoration: underline;">${ui.showAllHint}</button>` : ''}
          </div>
          <div>${nodes}</div>
        </div>
      `;
    }

    case 'package-json': {
      const pkg = {
        name: "@okancan/mobile-engineering-stack",
        version: "8.0.0",
        role: data.title,
        dependencies: common.skills
      };
      const highlighted = escapeHtml(JSON.stringify(pkg, null, 2))
        .replace(/(&quot;[^&]+&quot;)(\s*:)/g, '<span class="json-key">$1</span>$2')
        .replace(/(:\s*)(&quot;[^&]+&quot;)/g, '$1<span class="json-str">$2</span>')
        .replace(/(\s+)(&quot;[^&]+&quot;)(,?)/g, '$1<span class="json-item">$2</span>$3');
      return echo + `<pre class="json-pre">${highlighted}</pre>`;
    }

    case 'pipeline': {
      const completed = entry.completedSteps || 0;
      const lines = ui.pipeSteps
        .slice(0, completed)
        .map((step) => `<div style="display: flex; gap: 8px; font-size: 12px;"><span style="color: var(--success);">✔</span><span>${step}</span></div>`)
        .join('');
      const doneHtml = completed >= ui.pipeSteps.length
        ? `<div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border); color: var(--success); font-weight: 600; font-size: 12px;">${ui.pipeDone}</div>`
        : `<div style="color: var(--amber); font-size: 12px;">⠋ Running...</div>`;
      return echo + `
        <div class="term-box" style="display: flex; flex-direction: column; gap: 6px;">
          <div style="color: var(--accent); font-weight: 700; margin-bottom: 4px;">${ui.pipeStart}</div>
          ${lines}
          ${doneHtml}
        </div>
      `;
    }

    case 'edu':
      return echo + `
        <div class="term-box" style="display: flex; flex-direction: column; gap: 12px;">
          <div>
            <div style="color: var(--violet); font-size: 11px; text-transform: uppercase; font-weight: 700;">${ui.eduTitle}</div>
            <div style="font-family: var(--font-sans); font-weight: 700; font-size: 14px; margin-top: 3px;">${data.education.degree}</div>
            <div style="font-family: var(--font-sans); font-size: 13px; color: var(--text-secondary);">${data.education.school} • ${data.education.location} (${data.education.period})</div>
          </div>
          <div style="height: 1px; background: var(--border);"></div>
          <div>
            <div style="color: var(--violet); font-size: 11px; text-transform: uppercase; font-weight: 700; margin-bottom: 6px;">${ui.langTitle}</div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              ${data.languages.map((l) => `<span class="skill-tag"><strong>${l.name}:</strong> ${l.level}</span>`).join('')}
            </div>
          </div>
        </div>
      `;

    case 'contact':
      return echo + `
        <div class="term-box">
          <div style="color: var(--accent); font-size: 11px; text-transform: uppercase; font-weight: 700; margin-bottom: 10px;">${ui.contactTitle}</div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px;">
            <button class="pill-link" style="justify-content: space-between;" onclick="copyText('${common.email}', '${ui.copyEmail}')">
              <span>📧 ${common.email}</span><span style="color: var(--accent);">${ui.copyBtn}</span>
            </button>
            <button class="pill-link" style="justify-content: space-between;" onclick="copyText('${common.phone}', '${ui.copyPhone}')">
              <span>📱 ${common.phone}</span><span style="color: var(--accent);">${ui.copyBtn}</span>
            </button>
            <a class="pill-link" style="justify-content: space-between;" href="${common.linkedin}" target="_blank" rel="noopener noreferrer">
              <span>🔗 ${common.linkedinLabel}</span><span style="color: var(--success);">${ui.openBtn}</span>
            </a>
            <a class="pill-link" style="justify-content: space-between;" href="${common.github}" target="_blank" rel="noopener noreferrer">
              <span>💻 ${common.githubLabel}</span><span style="color: var(--success);">${ui.openBtn}</span>
            </a>
          </div>
        </div>
      `;

    case 'help':
      return echo + `
        <div class="term-box">
          <div style="font-weight: 700; margin-bottom: 8px; font-size: 12.5px;">${ui.helpTitle}</div>
          <div style="display: flex; flex-direction: column; gap: 6px; font-size: 12px;">
            ${ui.helpRows
              .map(([cmd, desc]) => `
                <div style="display: flex; flex-wrap: wrap; gap: 6px 14px;">
                  <button onclick="runCommand('${cmd.split(' / ')[0]}')" style="color: var(--accent); font-weight: 600; min-width: 185px; text-align: left;">${cmd}</button>
                  <span style="font-family: var(--font-sans); color: var(--text-secondary);">${desc}</span>
                </div>
              `)
              .join('')}
          </div>
        </div>
      `;

    case 'status-msg':
      return echo + `<div style="color: var(--success); font-size: 12px;">✔ ${escapeHtml(entry.message)}</div>`;

    default:
      return echo + `<div style="color: var(--danger); font-size: 12px;">${ui.cmdNotFound} <strong>${escapeHtml(entry.rawCmd)}</strong>. ${ui.cmdHint}</div>`;
  }
}

function toggleElement(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('hidden');
}

// =========================================================================
// 6. COMMAND EXECUTION ENGINE
// =========================================================================
function runCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;

  if (state.mode !== 'cli') setMode('cli');
  state.inputHistory.push(cmd);
  state.historyCursor = state.inputHistory.length;

  const norm = cmd.toLowerCase();

  if (norm === 'clear') {
    state.terminalEntries = [{ type: 'cleared' }];
    renderAllTerminalEntries();
    return;
  }

  if (norm === 'theme dark' || norm === 'theme light') {
    const target = norm.endsWith('light') ? 'light' : 'dark';
    applyTheme(target);
    state.terminalEntries.push({ type: 'status-msg', rawCmd: cmd, message: `Theme switched to ${target}` });
    renderAllTerminalEntries();
    return;
  }

  if (norm === 'lang tr' || norm === 'lang en') {
    const target = norm.endsWith('en') ? 'en' : 'tr';
    state.terminalEntries.push({ type: 'status-msg', rawCmd: cmd, message: `Language switched to ${target.toUpperCase()}` });
    setLanguage(target);
    return;
  }

  if (norm === 'gui') {
    setMode('gui');
    return;
  }

  if (norm === 'whoami') {
    state.terminalEntries.push({ type: 'whoami', rawCmd: cmd });
  } else if (norm === 'inspect --native') {
    state.terminalEntries.push({ type: 'inspect-native', rawCmd: cmd });
    setWidgetTab('live');
  } else if (norm === 'git log --career') {
    state.terminalEntries.push({ type: 'git-log', rawCmd: cmd, all: false });
  } else if (norm === 'git log --career --all') {
    state.terminalEntries.push({ type: 'git-log', rawCmd: cmd, all: true });
  } else if (norm === 'cat package.json') {
    state.terminalEntries.push({ type: 'package-json', rawCmd: cmd });
  } else if (norm === 'about --edu') {
    state.terminalEntries.push({ type: 'edu', rawCmd: cmd });
  } else if (norm === 'contact') {
    state.terminalEntries.push({ type: 'contact', rawCmd: cmd });
  } else if (norm === 'help') {
    state.terminalEntries.push({ type: 'help', rawCmd: cmd });
  } else if (norm === 'run pipeline') {
    setWidgetTab('ota');
    const entry = { type: 'pipeline', rawCmd: cmd, completedSteps: 0 };
    state.terminalEntries.push(entry);
    renderAllTerminalEntries();
    const total = t().ui.pipeSteps.length;
    for (let i = 1; i <= total; i++) {
      setTimeout(() => {
        entry.completedSteps = i;
        renderAllTerminalEntries();
      }, i * 280);
    }
    return;
  } else {
    state.terminalEntries.push({ type: 'unknown', rawCmd: cmd });
  }

  renderAllTerminalEntries();
}

function submitCurrentInput() {
  const input = document.getElementById('terminal-input');
  const val = input.value;
  input.value = '';
  runCommand(val);
}

// =========================================================================
// 7. RIGHT PANEL: QUICK INSPECTOR SIDEBAR (DESKTOP)
// =========================================================================
function renderWidget() {
  const panel = document.getElementById('widget-panel');
  if (!panel) return;
  const data = t();
  const ui = data.ui;
  const common = cvData.common;
  const isTr = state.lang === 'tr';

  const coreTags = [
    'React Native',
    'TypeScript',
    'Swift',
    'Kotlin',
    'Zustand',
    'TanStack Query',
    'ActivityKit',
    'CarPlay',
    'Android Auto',
    'GitHub Actions',
    'OTA / EAS'
  ];

  panel.innerHTML = `
    <div class="widget-header">
      <span class="widget-title">${isTr ? 'Hızlı Özet' : 'Quick Inspector'}</span>
      <span class="widget-badge">${isTr ? '8+ Yıl Mobil' : '8+ Yrs Mobile'}</span>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-label">${isTr ? 'Öne Çıkan Projeler' : 'Featured Work'}</div>

      <button class="sidebar-project" onclick="runCommand('git log --career')">
        <div class="sidebar-project-head">
          <span class="sidebar-project-title">Mythos Cards</span>
          <span class="sidebar-project-tag">iOS Live Activity</span>
        </div>
        <div class="sidebar-project-desc">
          ${isTr ? 'Canlı müzayede (ActivityKit), Zustand, TanStack Query ve GitHub Actions OTA.' : 'Live auctions (ActivityKit), Zustand, TanStack Query & GitHub Actions OTA.'}
        </div>
      </button>

      <button class="sidebar-project" onclick="runCommand('inspect --native')">
        <div class="sidebar-project-head">
          <span class="sidebar-project-title">KoçDigital — Wat Mobilite</span>
          <span class="sidebar-project-tag">CarPlay &amp; Auto</span>
        </div>
        <div class="sidebar-project-desc">
          ${isTr ? 'Swift/Kotlin Native Modüller, Apple CarPlay & Android Auto entegrasyonları.' : 'Swift/Kotlin Native Modules, Apple CarPlay & Android Auto integrations.'}
        </div>
      </button>

      <button class="sidebar-project" onclick="runCommand('inspect --native')">
        <div class="sidebar-project-head">
          <span class="sidebar-project-title">AVA Automotive</span>
          <span class="sidebar-project-tag">Native Android</span>
        </div>
        <div class="sidebar-project-desc">
          ${isTr ? 'Araç içi multimedya sistemleri için düşük gecikmeli native launcher.' : 'Low-latency native Android launcher for in-vehicle infotainment.'}
        </div>
      </button>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-label">${isTr ? 'Çekirdek Teknoloji Yığını' : 'Core Stack'}</div>
      <div class="sidebar-tags">
        ${coreTags.map((tag) => `<span class="sidebar-tag">${tag}</span>`).join('')}
      </div>
    </div>

    <div class="sidebar-footer">
      <div class="action-row" style="margin-top: 0;">
        <button class="pill-link accent" style="flex: 1; justify-content: center;" onclick="copyText('${common.email}', '${ui.copyEmail}')">
          📋 ${common.email}
        </button>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
        <a class="pill-link" style="justify-content: center;" href="${common.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a class="pill-link" style="justify-content: center;" href="${common.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
      <button class="sidebar-gui-btn" onclick="setMode('gui')">
        ${isTr ? 'GUI Özgeçmiş Görünümüne Geç →' : 'Switch to GUI Resume View →'}
      </button>
    </div>
  `;
}

// =========================================================================
// 8. GUI MODE & PRINT VIEW RENDERERS
// =========================================================================
function renderGuiMode() {
  const data = t();
  const ui = data.ui;
  const common = cvData.common;

  document.getElementById('view-gui').innerHTML = `
    <!-- Hero Card -->
    <section class="gui-card">
      <div class="hero-top">
        <div>
          <h1 style="font-size: 28px; font-weight: 700; letter-spacing: -0.02em;">${common.name}</h1>
          <p style="color: var(--accent); font-weight: 600; font-size: 15px; margin-top: 4px;">${data.title}</p>
          <p style="font-size: 13px; color: var(--text-muted); margin-top: 6px;">📍 ${data.location} &nbsp;•&nbsp; 📱 ${common.phone}</p>
          <div class="stat-pills">
            <span class="stat-pill">8+ ${state.lang === 'tr' ? 'Yıl Mobil' : 'Yrs Mobile'}</span>
            <span class="stat-pill">7 ${state.lang === 'tr' ? 'Rol' : 'Roles'}</span>
          </div>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <button class="pill-link accent" onclick="copyText('${common.email}', '${ui.copyEmail}')">📋 ${common.email}</button>
          <a class="pill-link" href="${common.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a class="pill-link" href="${common.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
      <div class="summary-callout" style="margin-top: 18px;">${data.summary}</div>
    </section>

    <!-- Featured Native & Platform Bridges -->
    <section class="gui-card">
      <div class="gui-section-title">${ui.guiHighlights}</div>
      <div class="highlight-strip">
        <div class="highlight-item">
          <strong>Swift / Kotlin Native Modules</strong>
          <span>${state.lang === 'tr' ? 'Özel platform köprüleri ve performans optimizasyonu' : 'Custom platform bridges & performance tuning'}</span>
        </div>
        <div class="highlight-item">
          <strong>CarPlay &amp; Android Auto</strong>
          <span>${state.lang === 'tr' ? 'Wat Mobilite & AVA araç içi deneyimleri' : 'Wat Mobility & AVA in-vehicle experiences'}</span>
        </div>
        <div class="highlight-item">
          <strong>iOS Live Activity</strong>
          <span>${state.lang === 'tr' ? 'Mythos Cards canlı müzayede & Dynamic Island takibi' : 'Mythos Cards live auction & Dynamic Island tracking'}</span>
        </div>
        <div class="highlight-item">
          <strong>CI/CD &amp; OTA Updates</strong>
          <span>GitHub Actions, EAS, CodePush, TestFlight</span>
        </div>
      </div>
    </section>

    <!-- Experience Timeline -->
    <section class="gui-card">
      <div class="gui-section-title">${ui.guiExperience}</div>
      <div>
        ${data.experience
          .map(
            (exp) => `
          <article class="exp-item">
            <div class="exp-top">
              <div>
                <h3 style="font-size: 16px; font-weight: 700;">${exp.company}</h3>
                <div style="font-size: 13px; color: var(--accent); font-weight: 500;">${exp.role} • ${exp.location}</div>
              </div>
              <span style="font-family: var(--font-mono); font-size: 12px; color: var(--text-muted);">${exp.period}</span>
            </div>
            <ul class="exp-bullets">
              ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
            <div class="skill-tags" style="margin-top: 12px;">
              ${exp.tags.map((tag) => `<span class="skill-tag">${tag}</span>`).join('')}
            </div>
          </article>
        `
          )
          .join('')}
      </div>
    </section>

    <!-- Categorized Skills -->
    <section class="gui-card">
      <div class="gui-section-title">${ui.guiSkills}</div>
      <div class="skills-grid">
        ${Object.keys(common.skills)
          .map(
            (key) => `
          <div class="skill-group">
            <div style="font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--accent);">${data.skillLabels[key]}</div>
            <div class="skill-tags">
              ${common.skills[key].map((item) => `<span class="skill-tag">${item}</span>`).join('')}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>

    <!-- Education & Languages -->
    <section class="gui-card">
      <div class="gui-section-title">${ui.guiEduLang}</div>
      <div class="skills-grid">
        <div class="skill-group">
          <div style="font-weight: 700; font-size: 14px;">${data.education.degree}</div>
          <div style="font-size: 13px; color: var(--text-secondary); margin-top: 3px;">${data.education.school}, ${data.education.location}</div>
          <div style="font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); margin-top: 3px;">${data.education.period}</div>
        </div>
        <div class="skill-group">
          ${data.languages.map((l) => `<div style="font-size: 13.5px; margin-bottom: 5px;"><strong>${l.name}:</strong> <span style="color: var(--text-secondary);">${l.level}</span></div>`).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderPrintView() {
  const data = t();
  const ui = data.ui;
  const common = cvData.common;

  document.getElementById('print-cv').innerHTML = `
    <div style="border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 10px;">
      <h1>${common.name}</h1>
      <div style="font-weight: 600; font-size: 12px; color: #334155;">${data.title}</div>
      <div style="font-size: 10.5px; color: #475569; margin-top: 3px;">
        ${data.location} • ${common.phone} • ${common.email} • ${common.linkedinLabel} • ${common.githubLabel}
      </div>
    </div>

    <h2>${ui.guiSummary}</h2>
    <p>${data.summary}</p>

    <h2>${ui.guiSkills}</h2>
    ${Object.keys(common.skills)
      .map((key) => `<div style="margin-bottom: 3px;"><strong>${data.skillLabels[key]}:</strong> ${common.skills[key].join(', ')}</div>`)
      .join('')}

    <h2>${ui.guiExperience}</h2>
    ${data.experience
      .map(
        (exp) => `
      <div class="print-role">
        <div class="print-role-head">
          <span>${exp.role} | ${exp.company}</span>
          <span>${exp.period} | ${exp.location}</span>
        </div>
        <ul>${exp.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
      </div>
    `
      )
      .join('')}

    <h2>${ui.guiEduLang}</h2>
    <div><strong>${data.education.degree}</strong> | ${data.education.school}, ${data.education.location} (${data.education.period})</div>
    <div style="margin-top: 3px;"><strong>${ui.langTitle}:</strong> ${data.languages.map((l) => `${l.name} (${l.level})`).join(' | ')}</div>
  `;
}

function renderAll() {
  renderHeaderControls();
  renderQuickChips();
  renderAllTerminalEntries();
  renderWidget();
  renderGuiMode();
  renderPrintView();
}

// =========================================================================
// 9. INITIALIZATION, KEYBOARD SHORTCUTS & LIVE EV SIMULATION
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  document.documentElement.lang = state.lang;

  const input = document.getElementById('terminal-input');
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitCurrentInput();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (state.historyCursor > 0) {
        state.historyCursor--;
        input.value = state.inputHistory[state.historyCursor];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (state.historyCursor < state.inputHistory.length - 1) {
        state.historyCursor++;
        input.value = state.inputHistory[state.historyCursor];
      } else {
        state.historyCursor = state.inputHistory.length;
        input.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.value.trim().toLowerCase();
      if (!val) return;
      const match = availableCommands.find((c) => c.startsWith(val));
      if (match) input.value = match;
    }
  });

  // Initial Boot Sequence (350ms) -> whoami
  state.terminalEntries = [{ type: 'boot' }];
  renderAll();

  setTimeout(() => {
    state.bootComplete = true;
    state.terminalEntries.push({ type: 'whoami', rawCmd: 'whoami' });
    renderAllTerminalEntries();
  }, 350);
});
