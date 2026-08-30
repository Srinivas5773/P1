/**
 * Dynamic Theme & Customizer Engine
 */
const AVAILABLE_THEMES = ['dark', 'light', 'cyberpunk', 'midnight', 'emerald'];

const THEME_PRESETS = {
  dark: { bg: '#0b0f19', surface: '#1e293b', text: '#f8fafc', primary: '#6366f1' },
  light: { bg: '#f8fafc', surface: '#ffffff', text: '#0f172a', primary: '#4f46e5' },
  cyberpunk: { bg: '#050505', surface: '#12072b', text: '#f0fdf4', primary: '#06b6d4' },
  midnight: { bg: '#030712', surface: '#111827', text: '#f9fafb', primary: '#8b5cf6' },
  emerald: { bg: '#022c22', surface: '#064e3b', text: '#ecfdf5', primary: '#10b981' }
};

class ThemeEngine {
  constructor() {
    this.storageKey = 'aura_theme_preference';
    this.currentTheme = this.loadTheme();
  }

  loadTheme() {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(this.storageKey);
      if (saved && AVAILABLE_THEMES.includes(saved)) {
        return saved;
      }
    }
    return 'dark';
  }

  setTheme(themeName) {
    if (!AVAILABLE_THEMES.includes(themeName)) {
      console.warn(`Theme ${themeName} not recognized. Defaulting to dark.`);
      themeName = 'dark';
    }

    this.currentTheme = themeName;

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, themeName);
    }

    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', themeName);
    }

    return this.getThemeData();
  }

  toggleTheme() {
    const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    return this.setTheme(nextTheme);
  }

  getCurrentTheme() {
    return this.currentTheme;
  }

  getThemeData() {
    return {
      theme: this.currentTheme,
      palette: THEME_PRESETS[this.currentTheme] || THEME_PRESETS.dark
    };
  }

  getAvailableThemes() {
    return [...AVAILABLE_THEMES];
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ThemeEngine, AVAILABLE_THEMES, THEME_PRESETS };
} else {
  window.ThemeEngine = ThemeEngine;
  window.themeEngine = new ThemeEngine();
}
