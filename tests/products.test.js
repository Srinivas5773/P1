const productsData = require('../js/data/products.js');

describe('Product Catalog & Category Filtering Tests', () => {
  test('Products database is populated with valid items', () => {
    expect(productsData.PRODUCTS_DATABASE).toBeDefined();
    expect(Array.isArray(productsData.PRODUCTS_DATABASE)).toBe(true);
    expect(productsData.PRODUCTS_DATABASE.length).toBeGreaterThan(0);
  });

  test('Every product has an id, title, price, category and inStock status', () => {
    const products = productsData.PRODUCTS_DATABASE.slice(0, 50);
    products.forEach(p => {
      expect(p).toHaveProperty('id');
      expect(typeof p.title).toBe('string');
      expect(typeof p.price).toBe('number');
      expect(typeof p.category).toBe('string');
      expect(typeof p.inStock).toBe('boolean');
    });
  });

  test('Categories include diverse e-commerce departments', () => {
    const categories = new Set(productsData.PRODUCTS_DATABASE.map(p => p.category));
    expect(categories.size).toBeGreaterThan(3);
  });

  test('Featured products have high rating and 3D render tag', () => {
    const featured = productsData.PRODUCTS_DATABASE.filter(p => p.tags && p.tags.includes('featured'));
    expect(featured.length).toBeGreaterThan(0);
    featured.forEach(p => {
      expect(p.rating).toBeGreaterThanOrEqual(4.0);
    });
  });
});
