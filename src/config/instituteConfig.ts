// Institute Configuration
// This file is auto-generated during build process
// Edit institute.config.json to customize for different institutes

export interface InstituteConfig {
  instituteName: string;
  instituteTagline: string;
  logo: {
    path: string;
    alt: string;
    width: number;
    height: number;
  };
  branding: {
    primaryColor: string;
    accentColor: string;
    backgroundColor: string;
  };
  googleSheets: {
    apiKey: string;
    plusOneSheetId: string;
    plusTwoSheetId: string;
    plusOneRange: string;
    plusTwoRange: string;
  };
  features: {
    showPlusOne: boolean;
    showPlusTwo: boolean;
    enableExport: boolean;
    enableSearch: boolean;
    enableChapterDetails: boolean;
  };
  contact: {
    email: string;
    phone: string;
    website: string;
  };
}

// Load configuration from environment or use defaults
const loadConfig = (): InstituteConfig => {
  // Try to load from injected config (set during build)
  if (typeof window !== 'undefined' && (window as any).__INSTITUTE_CONFIG__) {
    return (window as any).__INSTITUTE_CONFIG__;
  }

  // Fallback to environment variables
  return {
    instituteName: import.meta.env.VITE_INSTITUTE_NAME || 'Inspire The Pioneer',
    instituteTagline: import.meta.env.VITE_INSTITUTE_TAGLINE || 'Weekly Examination Leaderboard',
    logo: {
      path: import.meta.env.VITE_LOGO_PATH || '/logo.png',
      alt: import.meta.env.VITE_LOGO_ALT || 'Institute Logo',
      width: parseInt(import.meta.env.VITE_LOGO_WIDTH || '120'),
      height: parseInt(import.meta.env.VITE_LOGO_HEIGHT || '120'),
    },
    branding: {
      primaryColor: import.meta.env.VITE_PRIMARY_COLOR || '#FFFFFF',
      accentColor: import.meta.env.VITE_ACCENT_COLOR || '#FCD34D',
      backgroundColor: import.meta.env.VITE_BG_COLOR || '#000000',
    },
    googleSheets: {
      apiKey: import.meta.env.VITE_GOOGLE_SHEETS_API_KEY || '',
      plusOneSheetId: import.meta.env.VITE_GOOGLE_SHEET_PLUS_ONE_ID || '',
      plusTwoSheetId: import.meta.env.VITE_GOOGLE_SHEET_PLUS_TWO_ID || '',
      plusOneRange: import.meta.env.VITE_GOOGLE_SHEET_PLUS_ONE_RANGE || 'E6!A2:B59',
      plusTwoRange: import.meta.env.VITE_GOOGLE_SHEET_PLUS_TWO_RANGE || 'E6!A2:B74',
    },
    features: {
      showPlusOne: import.meta.env.VITE_SHOW_PLUS_ONE !== 'false',
      showPlusTwo: import.meta.env.VITE_SHOW_PLUS_TWO !== 'false',
      enableExport: import.meta.env.VITE_ENABLE_EXPORT !== 'false',
      enableSearch: import.meta.env.VITE_ENABLE_SEARCH !== 'false',
      enableChapterDetails: import.meta.env.VITE_ENABLE_CHAPTER_DETAILS !== 'false',
    },
    contact: {
      email: import.meta.env.VITE_CONTACT_EMAIL || '',
      phone: import.meta.env.VITE_CONTACT_PHONE || '',
      website: import.meta.env.VITE_CONTACT_WEBSITE || '',
    },
  };
};

export const instituteConfig = loadConfig();
