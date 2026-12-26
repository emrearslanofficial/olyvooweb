// Single source of truth for Olyvoo store links, deep links & metadata.
// When iOS App Store and Google Play go live, simply paste the store URLs below.
// Leaving them empty shows the "Coming Soon + Early Access Notify" experience.

export const STORE_CONFIG = {
  APP_STORE_URL: "",
  PLAY_STORE_URL: "",
  SMART_DOWNLOAD_URL: "https://olyvoo.com/go",
  SITE_URL: "https://olyvoo.com",
  ANDROID_PACKAGE: "com.olyvoo.app",
  IOS_BUNDLE_ID: "com.olyvoo.olyvoo",
  IOS_TEAM_ID: "BAM3497C4K",
  SUPPORT_EMAIL: "support@olyvoo.com",
  INSTAGRAM_URL: "https://instagram.com/olyvooapp",
  COMPANY_NAME: "Emmedya",
};

export const hasAnyStoreLive = () =>
  Boolean(STORE_CONFIG.APP_STORE_URL || STORE_CONFIG.PLAY_STORE_URL);
