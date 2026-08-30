const { CurrencyConverter, SUPPORTED_CURRENCIES } = require('../js/modules/currency_converter.js');

describe('Currency Converter & Localization Engine Unit Tests', () => {
  let converter;

  beforeEach(() => {
    converter = new CurrencyConverter('USD');
  });

  test('Should list all supported currencies', () => {
    const list = converter.getSupportedCurrencies();
    expect(list.length).toBe(Object.keys(SUPPORTED_CURRENCIES).length);
    expect(list.some(c => c.code === 'INR')).toBe(true);
    expect(list.some(c => c.code === 'EUR')).toBe(true);
  });

  test('Should convert USD to EUR with correct exchange rate', () => {
    const converted = converter.convert(100, 'EUR');
    expect(converted).toBe(92); // 100 * 0.92 = 92.00
  });

  test('Should convert USD to INR accurately', () => {
    const converted = converter.convert(100, 'INR');
    expect(converted).toBe(8350); // 100 * 83.5 = 8350
  });

  test('Should format currency strings with symbols correctly', () => {
    expect(converter.formatPrice(100, 'USD')).toBe('$100.00');
    expect(converter.formatPrice(100, 'EUR')).toBe('€92.00');
    expect(converter.formatPrice(100, 'GBP')).toBe('£79.00');
    expect(converter.formatPrice(100, 'INR')).toBe('₹8,350');
    expect(converter.formatPrice(100, 'JPY')).toBe('¥15,500');
  });

  test('Should fallback to USD on invalid currency code', () => {
    const curr = converter.setCurrency('UNKNOWN');
    expect(curr.code).toBe('USD');
  });
});
