// Single source of truth for Olyvoo store links, deep links & metadata.
// Managed directly from the local Olyvoo Admin Panel (/dashboard/website).

export const STORE_CONFIG = {
  APP_STORE_URL: "",
  PLAY_STORE_URL: "",
  SMART_DOWNLOAD_URL: "https://olyvoo.com/go",
  SITE_URL: "https://olyvoo.com",
  WAITLIST_API_BASE: "https://notvoo-api.emmedya.com.tr",
  ANDROID_PACKAGE: "com.olyvoo.app",
  IOS_BUNDLE_ID: "com.olyvoo.olyvoo",
  IOS_TEAM_ID: "BAM3497C4K",
  SUPPORT_EMAIL: "support@olyvoo.com",
  INSTAGRAM_URL: "https://instagram.com/olyvooapp",
  COMPANY_NAME: "Emmedya",
  ANNOUNCEMENT: {
    enabled: false,
    type: "launch",
    textTr: "",
    textEn: "",
    ctaLabelTr: "",
    ctaLabelEn: "",
    ctaHref: "",
  },
};

export const hasAnyStoreLive = () =>
  Boolean(STORE_CONFIG.APP_STORE_URL || STORE_CONFIG.PLAY_STORE_URL);
