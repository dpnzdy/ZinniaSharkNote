// Store URL, release version and prices must come from the confirmed public listing.
const iconRevision = '10412402';

export const config = {
  name: 'ZinniaShark Note',
  appIcon: `assets/app-icon.webp?v=${iconRevision}`,
  favicon: `assets/favicon.png?v=${iconRevision}`,
  appScreenshot: {
    src: 'assets/app-editor-windows-pro-2026-12-11.png',
    width: 1300,
    height: 900,
    alt: 'Windows용 ZinniaShark Note Pro 개발판에서 동영상 미리보기와 오디오 재생 버튼이 있는 문서를 연 화면',
  },
  previousName: 'Adequora Writer',
  renameStatus: 'published',
  firstReleaseDate: '2026-11-03',
  email: 'dpnzdy@zinniashark.com',
  releaseStatus: 'released',
  plannedVersion: '1.0',
  storeUrl: 'https://apps.microsoft.com/detail/9NKD9SB9HXMM',
  // Public packages and offers checked in the Store catalog on 2026-12-11.
  windowsEditions: {
    freeVersion: '1.1.7.0',
    proVersion: '1.0.8.0',
    proStoreUrl: 'https://apps.microsoft.com/detail/9PFRH9QLST85',
    trialDays: 30,
    proPriceUSD: 15.99,
    blockLimit: 500,
    mediaLimit: 15,
  },
  android: {
    storeUrl: 'https://play.google.com/store/apps/details?id=com.zinniashark.note',
    version: '1.1.0',
  },
  // Historical Microsoft Store rename release.
  releaseVersion: '1.0.2.0',
  releaseDate: '2026-11-06',
  publicSiteUrl: 'https://dpnzdy.github.io/ZinniaSharkNote/',
  cloudflareWebAnalyticsToken: 'd8abb8fae6c04438bea6a2517cd2ad60',
  umamiWebsiteId: '2c3984c1-ff0a-497b-b6e3-441d6d395f39',
  seo: {
    // Paste only the real tag's content value; blank values emit no verification tag.
    // Build-time GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION / NAVER_SITE_VERIFICATION override these.
    verificationFiles: ['googlea6320f79a65144c0.html'],
    verification: { google: 'GZtOlof2psXb4fhzjeMBUwSEOzaNF2egR0nn7RhqxXA', bing: 'CCCA485D34D5755BB1290AC1AAE0EE38', naver: '' },
  },
  policies: {
    'app-privacy': { status: 'final', version: '1.0', effectiveDate: '2026-11-01', file: 'APP-PRIVACY-1.0.md' },
    'android-app-privacy': { status: 'final', version: '1.2', effectiveDate: '2026-12-09', file: 'APP-PRIVACY-ANDROID-1.0.md' },
    'viewer-windows-privacy': { status: 'final', version: '1.0', effectiveDate: '2026-12-15', file: 'VIEWER-WINDOWS-PRIVACY-1.0.md' },
    eula: { status: 'draft', version: '0.1', file: 'EULA.md' },
    license: { status: 'draft', version: '0.2', file: 'DISTRIBUTION-AND-LICENSE-POLICY.md' },
    lifecycle: { status: 'draft', version: '0.1', file: 'SUPPORT-LIFECYCLE-AND-UPDATES.md' },
  },
};
