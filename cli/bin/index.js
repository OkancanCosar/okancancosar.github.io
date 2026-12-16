#!/usr/bin/env node

"use strict";

// =========================================================================
// 1. CV DATA (Synced with web/assets/js/app.js)
// =========================================================================
const cvData = {
  common: {
    name: "Okancan Coşar",
    handle: "npx okancancosar@latest",
    phone: "+90 552 322 2866",
    email: "okancancosar@gmail.com",
    linkedin: "https://linkedin.com/in/okancancosar",
    linkedinLabel: "linkedin.com/in/okancancosar",
    github: "https://github.com/okancancosar",
    githubLabel: "github.com/okancancosar",
    skills: {
      languages_frameworks: [
        "React Native",
        "TypeScript",
        "JavaScript (ES6+)",
        "Node.js",
        "Swift",
        "Kotlin",
        "Lynx.js"
      ],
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
        "EAS",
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
        "Over-The-Air (OTA)",
        "App Store & Google Play",
        "TestFlight",
        "CodePush",
        "Profiling & Performance",
        "Docker"
      ]
    }
  },
  tr: {
    title: "Kıdemli React Native Geliştirici | iOS & Android Mobil Mühendisi",
    location: "İzmir, Türkiye",
    focus: "Performanslı ve crash-free uygulamalar, Native Modules entegrasyonları, CI/CD & OTA",
    summary:
      "8+ yıllık mobil uygulama geliştirme deneyimine sahip; React Native, TypeScript ve JavaScript ile çoklu platform (iOS & Android) uygulamalar geliştiren Kıdemli React Native Geliştirici. Native Modüller (Swift/Kotlin) ile Android Auto, Apple CarPlay, iOS Live Activity entegrasyonları ile CI/CD ve OTA yayın süreçlerini yönetmektedir.",
    labels: {
      highlights: "ÖNE ÇIKAN DENEYİMLER",
      experience: "İŞ DENEYİMİ (7 ROL)",
      stack: "ÇEKİRDEK TEKNOLOJİLER",
      skills: "TEKNİK YETKİNLİKLER",
      education: "EĞİTİM & DİL",
      contact: "İLETİŞİM & BAĞLANTILAR",
      hint: "İpucu: Tüm CV için --all, İngilizce için --en, JSON için --json kullanın."
    },
    skillLabels: {
      languages_frameworks: "Diller & Framework'ler",
      architecture_state: "Mimari & Durum Yönetimi",
      platform_native: "Platform & Native",
      api_observability: "API, İzleme & Analitik",
      devops_release: "DevOps, CI/CD & Yayın"
    },
    experience: [
      {
        company: "Mythos Cards",
        role: "React Native Geliştirici",
        period: "Ocak 2026 – Günümüz",
        highlight: "Swift ActivityKit ile iOS Live Activity & Dynamic Island canlı müzayede deneyimi, Zustand & TanStack Query, GitHub Actions CI/CD ve OTA.",
        bullets: [
          "React Native & TypeScript ile iOS ve Android için ölçeklenebilir mobil uygulama özellikleri.",
          "Swift ActivityKit tabanlı iOS Live Activity ve Dynamic Island ile canlı müzayede (auction) takibi.",
          "Zustand ve TanStack Query ile API önbellekleme ve modern State Management mimarisi.",
          "GitHub Actions CI/CD, OTA güncellemeleri, Push Notifications, Deep Linking ve GA4."
        ]
      },
      {
        company: "KoçDigital (Wat Mobilite Projesi)",
        role: "React Native Geliştirici",
        period: "Eylül 2023 – Ocak 2026",
        highlight: "Wat Mobilite EV şarj uygulamasında çekirdek modüller ve Swift/Kotlin Native Modüller ile Apple CarPlay & Android Auto entegrasyonu.",
        bullets: [
          "Wat Mobilite elektrikli araç şarj uygulamasının iOS ve Android çekirdek modülleri.",
          "Özel Swift/Kotlin Native Modüller ile uçtan uca Android Auto ve Apple CarPlay entegrasyonu.",
          "Firebase Analytics ve Firebase App Distribution ile hızlandırılmış QA test dağıtım kanalları."
        ]
      },
      {
        company: "Enfotek Yazılım",
        role: "React Native Geliştirici",
        period: "Ağustos 2021 – Eylül 2023",
        highlight: "React Native & Expo ile kurumsal ERP sistemleri için tek kod tabanından iOS, Android ve Web çıktıları.",
        bullets: [
          "Kurumsal ERP sistemleri için yeniden kullanılabilir UI bileşenleri (iOS, Android, Web).",
          "Responsive layout uyumluluğu ve profiling/debugging tabanlı performans optimizasyonları."
        ]
      },
      {
        company: "Simternet Inc.",
        role: "React Native Geliştirici",
        period: "Haziran 2021 – Temmuz 2021",
        highlight: "Knowizz uygulaması için paket güncellemeleri, native derleme ve App Store yayın süreçleri.",
        bullets: [
          "Knowizz mobil uygulamasının paket güncellemeleri, native build ve App Store sürüm yönetimi."
        ]
      },
      {
        company: "Aruna Yazılım",
        role: "React Native Geliştirici",
        period: "Eylül 2019 – Mayıs 2021",
        highlight: "ERP entegre Android uygulamaları, Redux, Sentry crash reporting ve CodePush OTA altyapısı.",
        bullets: [
          "ERP yazılımlarıyla entegre Android uygulamaları; Redux state management ve Sentry izleme.",
          "CodePush ile canlı güncelleme (OTA) altyapısı."
        ]
      },
      {
        company: "AVA Araba Akıllandırma Sistemleri",
        role: "Mobil Uygulama Geliştirici",
        period: "Haziran 2018 – Mart 2019",
        highlight: "Araç içi multimedya sistemleri için yapay zekâ destekli native Android launcher.",
        bullets: [
          "Araç içi multimedya sistemleri için düşük gecikmeli native Android ana ekran (launcher) uygulaması."
        ]
      },
      {
        company: "Kodpit Yazılım A.Ş.",
        role: "Mobil Uygulama Geliştirici",
        period: "Temmuz 2015 – Eylül 2016",
        highlight: "Velibis okul öncesi veli bilgilendirme sistemi (native -> cross-platform geçişi).",
        bullets: [
          "Velibis projesinde native öğretmen/yönetici uygulamaları ve cross-platform mimariye geçiş."
        ]
      }
    ],
    education: "Bilgisayar Mühendisliği (Lisans) — Pamukkale Üniversitesi (2012 – 2018)",
    languages: "Türkçe (Ana Dil) • İngilizce (B1/B2 - İş Kullanımına Uygun)"
  },
  en: {
    title: "Senior React Native Developer | iOS & Android Mobile Engineer",
    location: "Izmir, Turkey",
    focus: "High-performance & crash-free apps, Native Modules integrations, CI/CD & OTA",
    summary:
      "Senior React Native Developer with 8+ years of mobile development experience building cross-platform (iOS & Android) apps with React Native & TypeScript. Experienced in reusable Component Architecture, modern State Management (Zustand, Redux, TanStack Query), deep Native Modules (Swift/Kotlin) including Android Auto, Apple CarPlay, and iOS Live Activity, plus CI/CD and OTA release pipelines.",
    labels: {
      highlights: "FEATURED EXPERIENCE",
      experience: "WORK EXPERIENCE (7 ROLES)",
      stack: "CORE TECH STACK",
      skills: "TECHNICAL SKILLS",
      education: "EDUCATION & LANGUAGES",
      contact: "CONTACT & LINKS",
      hint: "Tip: Use --all for full CV, --tr for Turkish, --json for JSON output."
    },
    skillLabels: {
      languages_frameworks: "Languages & Frameworks",
      architecture_state: "Architecture & State",
      platform_native: "Platform & Native",
      api_observability: "API & Observability",
      devops_release: "DevOps, CI/CD & Release"
    },
    experience: [
      {
        company: "Mythos Cards",
        role: "React Native Developer",
        period: "Jan 2026 – Present",
        highlight: "Swift ActivityKit iOS Live Activity & Dynamic Island for real-time auctions, Zustand & TanStack Query, GitHub Actions CI/CD & OTA.",
        bullets: [
          "Developing scalable iOS & Android features with React Native and TypeScript.",
          "Built Swift ActivityKit-powered iOS Live Activity & Dynamic Island for live auction tracking.",
          "Architected Zustand & TanStack Query state management, GitHub Actions CI/CD, OTA, and GA4."
        ]
      },
      {
        company: "KoçDigital (Wat Mobility Project)",
        role: "React Native Developer",
        period: "Sep 2023 – Jan 2026",
        highlight: "Core architecture for Wat Mobility EV charging app and end-to-end Apple CarPlay & Android Auto via Swift/Kotlin Native Modules.",
        bullets: [
          "Owned core module architecture and RESTful API integrations for Wat Mobility EV charging app.",
          "Built custom Swift/Kotlin Native Modules for end-to-end Android Auto & Apple CarPlay.",
          "Accelerated QA release cycles with Firebase Analytics & Firebase App Distribution."
        ]
      },
      {
        company: "Enfotek Yazılım",
        role: "React Native Developer",
        period: "Aug 2021 – Sep 2023",
        highlight: "Reusable UI components for enterprise ERP systems shipping iOS, Android, and Web from a unified React Native & Expo codebase.",
        bullets: [
          "Developed reusable UI components for enterprise ERP systems (iOS, Android, Web).",
          "Delivered responsive layouts and profiling/debugging-based performance optimizations."
        ]
      },
      {
        company: "Simternet Inc.",
        role: "React Native Developer",
        period: "Jun 2021 – Jul 2021",
        highlight: "Dependency upgrades, native build configs, and App Store release management for Knowizz.",
        bullets: [
          "Completed dependency upgrades, native build configurations, and App Store release management for Knowizz."
        ]
      },
      {
        company: "Aruna Yazılım",
        role: "React Native Developer",
        period: "Sep 2019 – May 2021",
        highlight: "ERP-integrated Android apps with React Native, Redux, Sentry crash reporting, and CodePush OTA.",
        bullets: [
          "Built ERP-integrated Android apps with Redux state management and Sentry crash reporting.",
          "Deployed CodePush Over-The-Air (OTA) update infrastructure."
        ]
      },
      {
        company: "AVA Araba Akıllandırma Sistemleri",
        role: "Mobile Application Developer",
        period: "Jun 2018 – Mar 2019",
        highlight: "Low-latency AI-assisted native Android home screen launcher for in-vehicle multimedia systems.",
        bullets: [
          "Developed AVA, a native Android launcher for in-vehicle multimedia systems."
        ]
      },
      {
        company: "Kodpit Yazılım A.Ş.",
        role: "Mobile Application Developer",
        period: "Jul 2015 – Sep 2016",
        highlight: "Native teacher/admin apps for Velibis preschool platform, followed by cross-platform migration.",
        bullets: [
          "Built native teacher and admin apps for Velibis and migrated to a cross-platform architecture."
        ]
      }
    ],
    education: "B.Sc. in Computer Engineering — Pamukkale University (2012 – 2018)",
    languages: "Turkish (Native) • English (Working Proficiency – B1/B2)"
  }
};

// =========================================================================
// 2. ZERO-DEPENDENCY ANSI & BOX RENDERING HELPERS
// =========================================================================
const args = process.argv.slice(2);
const useColor =
  !process.env.NO_COLOR &&
  !args.includes("--no-color") &&
  (process.stdout.isTTY || process.env.FORCE_COLOR === "1");

const ansi = (code, text) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text);
const c = {
  bold: (s) => ansi("1", s),
  dim: (s) => ansi("2", s),
  cyan: (s) => ansi("36", s),
  brightCyan: (s) => ansi("96", s),
  green: (s) => ansi("32", s),
  brightGreen: (s) => ansi("92", s),
  yellow: (s) => ansi("33", s),
  magenta: (s) => ansi("35", s),
  white: (s) => ansi("97", s),
  gray: (s) => ansi("90", s),
  bgCyanBlack: (s) => ansi("46;30;1", s)
};

const stripAnsi = (str) => str.replace(/\x1b\[[0-9;]*m/g, "");

const visibleLength = (str) => [...stripAnsi(str)].length;

const padRight = (str, width) => {
  const len = visibleLength(str);
  return len >= width ? str : str + " ".repeat(width - len);
};

function wrapText(text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (visibleLength(current) + 1 + visibleLength(word) <= maxWidth) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function getBoxWidth() {
  const cols = process.stdout.columns || 80;
  return Math.max(54, Math.min(78, cols - 4));
}

function renderBox(lines) {
  const innerWidth = getBoxWidth();
  const top = c.cyan(`╭${"─".repeat(innerWidth + 2)}╮`);
  const bottom = c.cyan(`╰${"─".repeat(innerWidth + 2)}╯`);
  const divider = c.cyan("├") + c.gray("─".repeat(innerWidth + 2)) + c.cyan("┤");

  const out = [top];
  for (const line of lines) {
    if (line === "---") {
      out.push(divider);
    } else {
      out.push(`${c.cyan("│")} ${padRight(line, innerWidth)} ${c.cyan("│")}`);
    }
  }
  out.push(bottom);
  return out.join("\n");
}

// =========================================================================
// 3. CLI VIEWS (DEFAULT CARD, FULL CV, JSON, HELP)
// =========================================================================
function printHelp() {
  console.log(`
${c.bold(c.brightCyan("okancancosar"))} ${c.gray("— Okancan Coşar CLI Resume & Business Card")}

${c.bold("Usage:")}
  npx okancancosar@latest [options]

${c.bold("Options:")}
  ${c.cyan("-a, --all")}        Show full career history (7 roles), skills & education
  ${c.cyan("-e, --en")}         Display output in English
  ${c.cyan("-t, --tr")}         Display output in Turkish (default)
  ${c.cyan("--json")}           Print structured resume data as JSON
  ${c.cyan("--no-color")}       Disable ANSI colors
  ${c.cyan("-h, --help")}       Show this help message
`);
}

function buildCardLines(lang, showAll) {
  const data = cvData[lang];
  const common = cvData.common;
  const innerWidth = getBoxWidth();
  const lines = [];

  const pushWrapped = (text, prefix = "", styleFn = (s) => s) => {
    const wrapped = wrapText(text, innerWidth - visibleLength(prefix));
    wrapped.forEach((w, idx) => {
      const p = idx === 0 ? prefix : " ".repeat(visibleLength(prefix));
      lines.push(p + styleFn(w));
    });
  };

  // Header
  lines.push(
    `${c.bold(c.white(common.name))}  ${c.gray("•")}  ${c.brightGreen(data.location)}`
  );
  pushWrapped(data.title, "", c.brightCyan);
  pushWrapped(data.focus, c.yellow(lang === "tr" ? "Odak: " : "Focus: "), c.dim);
  lines.push("---");

  // Summary (in --all mode)
  if (showAll) {
    pushWrapped(data.summary, "", c.dim);
    lines.push("---");
  }

  // Experience
  lines.push(
    c.bold(c.magenta(showAll ? data.labels.experience : data.labels.highlights))
  );
  lines.push("");

  const roles = showAll ? data.experience : data.experience.slice(0, 3);
  roles.forEach((exp, index) => {
    const bullet = index === 0 ? c.brightGreen("●") : c.cyan("○");
    const header = `${bullet} ${c.bold(c.white(exp.company))} ${c.gray("—")} ${c.cyan(exp.role)}`;
    if (visibleLength(header) <= innerWidth) {
      lines.push(header);
    } else {
      lines.push(`${bullet} ${c.bold(c.white(exp.company))}`);
      lines.push(`  ${c.cyan(exp.role)}`);
    }
    lines.push(`  ${c.gray(exp.period)}`);

    if (showAll) {
      for (const b of exp.bullets) {
        pushWrapped(b, "  " + c.gray("▪ "), c.dim);
      }
    } else {
      pushWrapped(exp.highlight, "  ", c.dim);
    }

    if (index < roles.length - 1) lines.push("");
  });

  lines.push("---");

  // Skills
  if (showAll) {
    lines.push(c.bold(c.magenta(data.labels.skills)));
    lines.push("");
    for (const [key, items] of Object.entries(common.skills)) {
      const label = c.bold(c.cyan(data.skillLabels[key] + ":"));
      lines.push(label);
      pushWrapped(items.join(" • "), "  ", c.dim);
    }
  } else {
    lines.push(c.bold(c.magenta(data.labels.stack)));
    const coreStack = [
      ...common.skills.languages_frameworks,
      "Zustand",
      "TanStack Query",
      "Apple CarPlay",
      "Android Auto",
      "iOS Live Activity",
      "GitHub Actions",
      "OTA / CodePush"
    ];
    pushWrapped(coreStack.join(" • "), "", c.white);
  }

  lines.push("---");

  // Education & Languages (in --all mode)
  if (showAll) {
    lines.push(c.bold(c.magenta(data.labels.education)));
    pushWrapped(data.education, c.cyan("• "), c.white);
    pushWrapped(data.languages, c.cyan("• "), c.dim);
    lines.push("---");
  }

  // Contact & Links
  lines.push(c.bold(c.magenta(data.labels.contact)));
  lines.push(`${c.cyan("Email   :")} ${c.white(common.email)}`);
  lines.push(`${c.cyan("Phone   :")} ${c.white(common.phone)}`);
  lines.push(`${c.cyan("LinkedIn:")} ${c.brightCyan(common.linkedin)}`);
  lines.push(`${c.cyan("GitHub  :")} ${c.brightCyan(common.github)}`);

  if (!showAll) {
    lines.push("");
    pushWrapped(data.labels.hint, "", c.gray);
  }

  return lines;
}

function main() {
  if (args.includes("--help") || args.includes("-h")) {
    printHelp();
    return;
  }

  const lang = args.includes("--en") || args.includes("-e") ? "en" : "tr";
  const showAll = args.includes("--all") || args.includes("-a");

  if (args.includes("--json")) {
    const payload = {
      ...cvData.common,
      locale: lang,
      ...cvData[lang]
    };
    delete payload.labels;
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log("");
  console.log(renderBox(buildCardLines(lang, showAll)));
  console.log("");
}

main();
