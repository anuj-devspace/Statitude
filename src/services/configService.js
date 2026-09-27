/**
 * Configuration & Settings Service for CivicPath (React)
 */
export class ConfigService {
  static STORAGE_KEY = 'civicpath_config';

  static getConfig() {
    const defaultCfg = {
      mode: 'reference_verified', // 'reference_verified' | 'gemini_live'
      geminiApiKey: '',
      strictGovOnly: true,
      lastUpdated: 'September 2026'
    };
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      return saved ? { ...defaultCfg, ...JSON.parse(saved) } : defaultCfg;
    } catch (e) {
      return defaultCfg;
    }
  }

  static saveConfig(cfg) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cfg));
  }
}
