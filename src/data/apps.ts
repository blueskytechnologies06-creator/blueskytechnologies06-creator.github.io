export type AppCategory = 'Game' | 'Productivity' | 'AI';
export type ReleaseStatus = 'live' | 'testing';

export interface AppScreenshot {
  src: string;
  alt: string;
  caption: string;
  hasFrame: boolean;
}

export interface StudioApp {
  id: 'qr-scanner' | 'raptorai' | 'stacko' | 'paperping' | 'typerush';
  name: string;
  packageId?: string;
  category: AppCategory;
  categoryLabel: string;
  status: ReleaseStatus;
  statusLabel: string;
  tagline: string;
  description: string;
  longDescription: string;
  platforms: string;
  version: string;
  effectiveDate: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  icon: string;
  featureGraphic: string;
  heroPreview: string;
  features: string[];
  privacyHighlights: string[];
  specs: {
    storage: string;
    account: string;
    monetization: string;
    permissions: string;
  };
  playStoreUrl?: string;
  privacyPolicyUrl?: string;
  dataSafetyUrl?: string;
  termsUrl?: string;
  screenshots: AppScreenshot[];
  adSupported: boolean;
}

export const STUDIO = {
  name: 'Blue Sky Technologies',
  shortName: 'Blue Sky Tech',
  email: 'blueskytechnologies06@gmail.com',
  githubUrl: 'https://github.com/blueskytechnologies06-creator',
  websiteUrl: 'https://blueskytechnologies06-creator.github.io',
  appAdsUrl: '/app-ads.txt',
  appAdsRecord: 'google.com, pub-2724470433317200, DIRECT, f08c47fec0942fa0',
  publisherId: 'pub-2724470433317200',
  year: 2026,
} as const;

export function buildClosedTestMailto(appName: string) {
  const subject = encodeURIComponent(`Closed Testing Access — ${appName}`);
  const body = encodeURIComponent(
    `Hi Blue Sky Technologies,\n\nI'd love to join the Google Play closed test for ${appName}.\n\nGoogle Play account email: \n`
  );
  return `mailto:${STUDIO.email}?subject=${subject}&body=${body}`;
}

export const APPS: StudioApp[] = [
  {
    id: 'qr-scanner',
    name: 'QR Scanner Generator',
    packageId: 'com.bs.qrscannergenerator',
    category: 'Productivity',
    categoryLabel: 'Utility',
    status: 'live',
    statusLabel: 'Live on Play Store',
    tagline: 'Scan fast. Generate custom QR & barcodes.',
    description:
      'All-in-one QR & barcode utility live on Google Play. Scan codes in real time from camera or gallery images, create custom QR codes & barcodes (CODE128, EAN13, UPC), save favourites, and share instantly—100% ad-free.',
    longDescription:
      'QR Scanner Generator is our live, publicly published utility on the Google Play Store. Scan printed or digital QR codes in real time with torch and zoom controls, generate QR codes for text, contacts, email, SMS, and social links plus standard barcode formats, and organize favourites right on your device with zero ads.',
    platforms: 'Android',
    version: 'Live',
    effectiveDate: 'Live on Google Play',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.16)',
    accentBorder: 'rgba(56, 189, 248, 0.42)',
    icon: '/assets/qr-scanner/app-icon.png',
    featureGraphic: '/assets/qr-scanner/feature-graphic.svg',
    heroPreview: '/assets/qr-scanner/screenshot-5.jpg',
    features: [
      'Real-Time Camera & Image Scan',
      'Custom QR & Barcodes',
      'Favourites & History',
      'Zero Ads',
    ],
    privacyHighlights: [
      'Live on Google Play · Zero ads',
      'Scan & generate QR codes and barcodes effortlessly',
    ],
    specs: {
      storage: 'Local history & favourites',
      account: 'None required',
      monetization: 'Zero ads',
      permissions: 'Camera (for scanning)',
    },
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.bs.qrscannergenerator',
    privacyPolicyUrl: 'https://sites.google.com/view/qrsg/home',
    screenshots: [
      {
        src: '/assets/qr-scanner/screenshot-5.jpg',
        alt: 'QR Scanner Generator camera scan screen with torch, zoom, and image scan tools',
        caption: 'Real-Time Camera & Gallery Scanner',
        hasFrame: true,
      },
      {
        src: '/assets/qr-scanner/screenshot-1.jpg',
        alt: 'QR Scanner Generator create menu supporting text, contact card, email, SMS, and social links',
        caption: 'Create Custom QR Codes for Any Format',
        hasFrame: true,
      },
      {
        src: '/assets/qr-scanner/screenshot-2.jpg',
        alt: 'QR Scanner Generator multiple barcode format selector including CODE128, EAN13, and UPC',
        caption: 'CODE128, EAN13, UPC & Barcode Formats',
        hasFrame: true,
      },
      {
        src: '/assets/qr-scanner/screenshot-3.jpg',
        alt: 'QR Scanner Generator generated QR preview with copy, share, and download actions',
        caption: 'Instant Share, Copy & Download',
        hasFrame: true,
      },
      {
        src: '/assets/qr-scanner/screenshot-4.jpg',
        alt: 'QR Scanner Generator favourites list for quick access to saved QR codes',
        caption: 'Save Important Codes to Favourites',
        hasFrame: true,
      },
    ],
    adSupported: false,
  },
  {
    id: 'raptorai',
    name: 'RaptorAI',
    packageId: 'com.raptorai',
    category: 'AI',
    categoryLabel: 'Offline AI Studio',
    status: 'testing',
    statusLabel: 'Closed Testing',
    tagline: 'Run powerful AI models 100% offline.',
    description:
      'Private on-device AI studio powered by PyTorch ExecuTorch. Chat with compact LLMs (Llama 3.2, SmolLM2), run computer vision, PaddleOCR, and embeddings locally.',
    longDescription:
      'All inference—LLM chat, image classification, object detection, document OCR, voice tools, and semantic embeddings—runs directly on your smartphone hardware. Prompts and images never leave your device, with zero ads and zero cloud subscriptions.',
    platforms: 'Android (iOS planned)',
    version: 'v1.0.4',
    effectiveDate: 'December 2026',
    accent: '#8B5CF6',
    accentSoft: 'rgba(139, 92, 246, 0.15)',
    accentBorder: 'rgba(139, 92, 246, 0.38)',
    icon: '/assets/raptorai/app-icon.jpg',
    featureGraphic: '/assets/raptorai/feature-graphic.jpg',
    heroPreview: '/assets/raptorai/screenshot-1-home.jpg',
    features: [
      'Offline LLM Chat',
      'Computer Vision',
      'PaddleOCR Scanner',
      'Vector Embeddings',
      'Zero Ads',
    ],
    privacyHighlights: [
      '100% on-device neural inference (ExecuTorch)',
      'Zero ads, zero tracking profiles, no account',
      'Prompts & media never leave your phone',
    ],
    specs: {
      storage: 'Local device sandbox',
      account: 'None required',
      monetization: 'Zero ads (Founder Pass)',
      permissions: 'Storage for local models',
    },
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.raptorai',
    privacyPolicyUrl: 'https://blueskytechnologies06-creator.github.io/RaptorAI-PrivacyPolicy/',
    dataSafetyUrl:
      'https://blueskytechnologies06-creator.github.io/RaptorAI-PrivacyPolicy/#data-safety',
    screenshots: [
      {
        src: '/assets/raptorai/screenshot-1-home.jpg',
        alt: 'RaptorAI home dashboard highlighting offline AI models',
        caption: 'Offline On-Device AI Dashboard',
        hasFrame: true,
      },
      {
        src: '/assets/raptorai/screenshot-2-workspaces.jpg',
        alt: 'RaptorAI workspaces for chat, vision, OCR, and embeddings',
        caption: 'Focused AI Workspaces',
        hasFrame: true,
      },
      {
        src: '/assets/raptorai/screenshot-chat.jpg',
        alt: 'RaptorAI streaming private LLM chat on device',
        caption: 'Private Streaming LLM Chat',
        hasFrame: true,
      },
      {
        src: '/assets/raptorai/screenshot-3-models.jpg',
        alt: 'RaptorAI local model manager with downloadable ExecuTorch models',
        caption: 'On-Device Model Manager',
        hasFrame: true,
      },
      {
        src: '/assets/raptorai/screenshot-4-specs.jpg',
        alt: 'RaptorAI device hardware specifications and readiness check',
        caption: 'Hardware Compatibility Check',
        hasFrame: true,
      },
      {
        src: '/assets/raptorai/screenshot-privacy.jpg',
        alt: 'RaptorAI privacy architecture overview screen',
        caption: 'Zero Cloud Privacy Guarantee',
        hasFrame: true,
      },
    ],
    adSupported: false,
  },
  {
    id: 'stacko',
    name: 'Stacko',
    packageId: 'com.stacko',
    category: 'Game',
    categoryLabel: 'Arcade Game',
    status: 'testing',
    statusLabel: 'Closed Testing',
    tagline: 'Tap to drop. Stack it high.',
    description:
      'Smooth 60 FPS one-tap block stacking with Classic mode, date-seeded Daily Challenges, and crisp Perfect Drop combos. Play offline anytime.',
    longDescription:
      'Engineered with React Native and Skia for silky 60 FPS motion and responsive haptic feedback. Stacko delivers pure arcade focus—no sign-ups, no developer servers, and zero ads during active gameplay.',
    platforms: 'Android (iOS planned)',
    version: 'v1.0.0',
    effectiveDate: 'December 23, 2026',
    accent: '#FFD166',
    accentSoft: 'rgba(255, 209, 102, 0.14)',
    accentBorder: 'rgba(255, 209, 102, 0.34)',
    icon: '/assets/stacko/app-icon.png',
    featureGraphic: '/assets/stacko/feature-graphic.png',
    heroPreview: '/assets/stacko/screenshot-tower.png',
    features: [
      '60 FPS Skia Engine',
      'Daily Challenge',
      'Perfect Combos',
      'Offline Play',
      'Haptic Feedback',
    ],
    privacyHighlights: [
      'No account, login, or developer backend',
      'High scores stored locally via MMKV',
      'Zero ads during active gameplay',
    ],
    specs: {
      storage: 'Local MMKV only',
      account: 'None required',
      monetization: 'AdMob (UMP consent)',
      permissions: 'INTERNET, VIBRATE',
    },
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.stacko',
    privacyPolicyUrl: 'https://blueskytechnologies06-creator.github.io/stacko-privacy-policy/',
    dataSafetyUrl:
      'https://blueskytechnologies06-creator.github.io/stacko-privacy-policy/#data-safety',
    screenshots: [
      {
        src: '/assets/stacko/screenshot-home.png',
        alt: 'Stacko home screen showing Classic and Daily Challenge modes',
        caption: 'Clean Home Screen & Mode Selector',
        hasFrame: false,
      },
      {
        src: '/assets/stacko/screenshot-game-start.png',
        alt: 'Stacko starting a new tower stacking run',
        caption: 'One-Tap Instant Start',
        hasFrame: false,
      },
      {
        src: '/assets/stacko/screenshot-tower.png',
        alt: 'Stacko mid-game colorful 60 FPS block tower',
        caption: 'Smooth 60 FPS Block Stacking',
        hasFrame: false,
      },
      {
        src: '/assets/stacko/screenshot-gameover.png',
        alt: 'Stacko game over score summary and retry screen',
        caption: 'Instant Retry & Score Tracking',
        hasFrame: false,
      },
    ],
    adSupported: true,
  },
  {
    id: 'paperping',
    name: 'PaperPing',
    packageId: 'com.paperping',
    category: 'Productivity',
    categoryLabel: 'Document Scanner',
    status: 'testing',
    statusLabel: 'Closed Testing',
    tagline: 'Scan papers. Never miss a date.',
    description:
      'Privacy-first offline document scanner with on-device OCR across 5 scripts, smart due-date reminders, watermark-free PDFs, and zero cloud sync.',
    longDescription:
      'Scan bills, warranties, IDs, receipts, and policies right on your phone. PaperPing reads text offline with bundled ML Kit Text Recognition, suggests key due dates for you to confirm, and keeps every byte on your device.',
    platforms: 'Android',
    version: 'v1.0.0',
    effectiveDate: 'December 2026',
    accent: '#4F7CFF',
    accentSoft: 'rgba(79, 124, 255, 0.14)',
    accentBorder: 'rgba(79, 124, 255, 0.36)',
    icon: '/assets/paperping/app-icon.jpg',
    featureGraphic: '/assets/paperping/feature-graphic.jpg',
    heroPreview: '/assets/paperping/screenshot-1-home.jpg',
    features: [
      'Offline OCR (5 Scripts)',
      'Smart Due Reminders',
      'Live Text Selection',
      'Multi-Page PDF',
      'Zero Watermarks',
    ],
    privacyHighlights: [
      '100% on-device OCR & document storage',
      'Zero cloud sync (allowBackup disabled)',
      'No account or external server upload',
    ],
    specs: {
      storage: '100% on-device (no cloud)',
      account: 'None required',
      monetization: 'AdMob (UMP consent)',
      permissions: 'Camera via ML Kit Scanner',
    },
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.paperping',
    privacyPolicyUrl: 'https://blueskytechnologies06-creator.github.io/paperping-privacy-policy/',
    dataSafetyUrl:
      'https://blueskytechnologies06-creator.github.io/paperping-privacy-policy/#data-safety',
    screenshots: [
      {
        src: '/assets/paperping/screenshot-1-home.jpg',
        alt: 'PaperPing Coming up home dashboard showing Overdue, Next 7 days, and Later document cards',
        caption: 'Smart Upcoming Dates Dashboard',
        hasFrame: true,
      },
      {
        src: '/assets/paperping/screenshot-2-scan.jpg',
        alt: 'PaperPing offline OCR review scan screen with detected date, amount, reference #, repeat cycle, and tags',
        caption: 'Offline On-Device OCR & Smart Filing',
        hasFrame: true,
      },
      {
        src: '/assets/paperping/screenshot-3-livetext.jpg',
        alt: 'PaperPing Live Text overlay with selectable invoice lines and OCR bounding boxes',
        caption: 'Tap Text Directly on Any Scan',
        hasFrame: true,
      },
      {
        src: '/assets/paperping/screenshot-4-search.jpg',
        alt: 'PaperPing offline SQLite FTS5 search screen with category filters and highlighted OCR snippets',
        caption: 'Instant Full-Text Offline Search',
        hasFrame: true,
      },
      {
        src: '/assets/paperping/screenshot-5-pdf-tools.jpg',
        alt: 'PaperPing PDF tools screen with watermark-free PDF/JPG export, AES-128 lock, merge, split, and rotate',
        caption: 'Watermark-Free Exports & PDF Tools',
        hasFrame: true,
      },
      {
        src: '/assets/paperping/screenshot-6-widgets.jpg',
        alt: 'PaperPing reminder notification with Snooze and Mark done actions, Home Screen widget, and launcher shortcuts',
        caption: 'Smart Alerts, Widget & Shortcuts',
        hasFrame: true,
      },
      {
        src: '/assets/paperping/screenshot-7-privacy.jpg',
        alt: 'PaperPing security and privacy settings with biometric App Lock, AES-256-GCM backups, and 30-day Trash',
        caption: 'Privacy-First Local Architecture',
        hasFrame: true,
      },
    ],
    adSupported: true,
  },
  {
    id: 'typerush',
    name: 'TypeRush',
    packageId: 'com.typerush',
    category: 'Productivity',
    categoryLabel: 'Typing & Skill',
    status: 'testing',
    statusLabel: 'Closed Testing',
    tagline: 'Type faster. Achieve more.',
    description:
      'High-precision mobile typing speed tests, targeted practice drills, detailed WPM & accuracy history, and customizable themes—with zero ads during active tests.',
    longDescription:
      'Sharpen your speed and accuracy with 30s to 5-minute tests across curated topics and difficulty levels. All WPM histories, streaks, and unlocked color palettes stay safely encrypted on-device with MMKV.',
    platforms: 'Android & iOS',
    version: 'v1.0.0',
    effectiveDate: 'December 2026',
    accent: '#10F48B',
    accentSoft: 'rgba(16, 244, 139, 0.12)',
    accentBorder: 'rgba(16, 244, 139, 0.34)',
    icon: '/assets/typerush/app-icon.png',
    featureGraphic: '/assets/typerush/feature-graphic.jpg',
    heroPreview: '/assets/typerush/screenshot-1-home.jpg',
    features: [
      'Real-Time WPM Engine',
      'Practice Drills',
      'Encrypted MMKV History',
      'Custom Color Themes',
      'Ad-Free Active Tests',
    ],
    privacyHighlights: [
      'Encrypted local MMKV score storage',
      'No sensitive permissions required',
      'GDPR/UK & CCPA UMP consent controls',
    ],
    specs: {
      storage: 'Encrypted MMKV (local)',
      account: 'None required',
      monetization: 'AdMob (UMP consent)',
      permissions: 'Minimal (no camera/mic/GPS)',
    },
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.typerush',
    privacyPolicyUrl: 'https://blueskytechnologies06-creator.github.io/TypeRush-PrivacyPolicy/',
    dataSafetyUrl:
      'https://blueskytechnologies06-creator.github.io/TypeRush-PrivacyPolicy/#data-safety',
    termsUrl: 'https://blueskytechnologies06-creator.github.io/TypeRush-PrivacyPolicy/#terms',
    screenshots: [
      {
        src: '/assets/typerush/screenshot-1-home.jpg',
        alt: 'TypeRush home screen with WPM stats, duration, difficulty, and topic selectors',
        caption: 'Custom Speed Test Setup',
        hasFrame: true,
      },
      {
        src: '/assets/typerush/screenshot-2-summary.jpg',
        alt: 'TypeRush post-test summary showing net WPM, accuracy, and insights',
        caption: 'Detailed Speed & Accuracy Breakdown',
        hasFrame: true,
      },
      {
        src: '/assets/typerush/screenshot-3-history.jpg',
        alt: 'TypeRush local history and progress chart screen',
        caption: 'Encrypted Local Progress History',
        hasFrame: true,
      },
      {
        src: '/assets/typerush/screenshot-4-practice.jpg',
        alt: 'TypeRush focused practice drills screen',
        caption: 'Targeted Practice Drills',
        hasFrame: true,
      },
      {
        src: '/assets/typerush/screenshot-5-settings.jpg',
        alt: 'TypeRush settings and privacy options screen',
        caption: 'Themes & Privacy Controls',
        hasFrame: true,
      },
      {
        src: '/assets/typerush/screenshot-6-ambient.jpg',
        alt: 'TypeRush ambient typing theme showcase',
        caption: 'Personalizable Ambient Themes',
        hasFrame: true,
      },
    ],
    adSupported: true,
  },
];

export const PHILOSOPHY_ITEMS = [
  {
    id: 'local',
    title: 'Local-First by Architecture',
    description:
      'AI prompts, documents, high scores, OCR text, and typing histories live directly on your device inside fast local storage. Zero developer cloud servers.',
    metric: '0 Servers',
  },
  {
    id: 'friction',
    title: 'Zero Account Friction',
    description:
      'No mandatory logins, email walls, or passwords before using our apps. Install, open, and get value in seconds with complete ownership to wipe local data anytime.',
    metric: '0 Sign-Ups',
  },
  {
    id: 'speed',
    title: 'Native-Grade Craft',
    description:
      'Built with strict TypeScript, React Native, Skia rendering, PyTorch ExecuTorch, and bundled ML Kit models so core features run smoothly offline.',
    metric: '60 FPS',
  },
  {
    id: 'ads',
    title: 'Respectful Monetization',
    description:
      'Stacko, PaperPing, and TypeRush use Google AdMob with full UMP consent controls (zero ads during active focus or gameplay), while QR Scanner Generator and RaptorAI are ad-free.',
    metric: 'UMP Verified',
  },
] as const;
