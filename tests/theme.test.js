const { ThemeEngine, AVAILABLE_THEMES, THEME_PRESETS } = require('../js/modules/theme_engine.js');

describe('Theme Engine & Customizer Unit Tests', () => {
  let engine;

  beforeEach(() => {
    engine = new ThemeEngine();
  });

  test('Should list all available theme names', () => {
    const themes = engine.getAvailableThemes();
    expect(themes).toContain('dark');
    expect(themes).toContain('light');
    expect(themes).toContain('cyberpunk');
  });

  test('Should set theme and return correct palette presets', () => {
    const data = engine.setTheme('cyberpunk');
    expect(data.theme).toBe('cyberpunk');
    expect(data.palette.primary).toBe('#06b6d4');
  });

  test('Should fallback to dark theme when unknown theme is passed', () => {
    const data = engine.setTheme('unknown_neon_theme');
    expect(data.theme).toBe('dark');
  });

  test('Should toggle between dark and light themes smoothly', () => {
    engine.setTheme('dark');
    const light = engine.toggleTheme();
    expect(light.theme).toBe('light');

    const dark = engine.toggleTheme();
    expect(dark.theme).toBe('dark');
  });
});
