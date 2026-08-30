/**
 * Currency Converter & Localization Engine
 */
const SUPPORTED_CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1.0, decimals: 2, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, decimals: 2, label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, decimals: 2, label: 'GBP (£)' },
  INR: { code: 'INR', symbol: '₹', rate: 83.5, decimals: 0, label: 'INR (₹)' },
  JPY: { code: 'JPY', symbol: '¥', rate: 155.0, decimals: 0, label: 'JPY (¥)' },
  CAD: { code: 'CAD', symbol: 'CA$', rate: 1.36, decimals: 2, label: 'CAD ($)' }
};

class CurrencyConverter {
  constructor(defaultCurrency = 'USD') {
    this.storageKey = 'aura_active_currency';
    this.currencies = { ...SUPPORTED_CURRENCIES };
    this.currentCurrency = this.loadCurrency(defaultCurrency);
  }

  loadCurrency(defaultCurrency) {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(this.storageKey);
      if (saved && this.currencies[saved]) {
        return saved;
      }
    }
    return defaultCurrency;
  }

  setCurrency(code) {
    const normalized = (code || '').toUpperCase();
    if (!this.currencies[normalized]) {
      console.warn(`Currency ${code} not supported. Defaulting to USD.`);
      this.currentCurrency = 'USD';
    } else {
      this.currentCurrency = normalized;
    }

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, this.currentCurrency);
    }

    return this.currencies[this.currentCurrency];
  }

  getCurrentCurrency() {
    return this.currencies[this.currentCurrency] || this.currencies.USD;
  }

  convert(amountInUSD, targetCurrencyCode = null) {
    const code = (targetCurrencyCode || this.currentCurrency).toUpperCase();
    const curr = this.currencies[code] || this.currencies.USD;
    const converted = (Number(amountInUSD) || 0) * curr.rate;
    return Number(converted.toFixed(curr.decimals));
  }

  formatPrice(amountInUSD, targetCurrencyCode = null) {
    const code = (targetCurrencyCode || this.currentCurrency).toUpperCase();
    const curr = this.currencies[code] || this.currencies.USD;
    const value = this.convert(amountInUSD, code);

    if (curr.decimals === 0) {
      return `${curr.symbol}${Math.round(value).toLocaleString()}`;
    }
    return `${curr.symbol}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  getSupportedCurrencies() {
    return Object.values(this.currencies);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CurrencyConverter, SUPPORTED_CURRENCIES };
} else {
  window.CurrencyConverter = CurrencyConverter;
  window.currencyConverter = new CurrencyConverter();
}
