const productsData = require('../js/data/products.js');
const ordersData = require('../js/data/orders.js');

describe('AuraStore E-Commerce Unit Tests', () => {
  test('Products database is loaded and contains items', () => {
    expect(productsData.PRODUCTS_DATABASE).toBeDefined();
    expect(Array.isArray(productsData.PRODUCTS_DATABASE)).toBe(true);
    expect(productsData.PRODUCTS_DATABASE.length).toBeGreaterThan(100);
  });

  test('Product items contain required fields', () => {
    const firstItem = productsData.PRODUCTS_DATABASE[0];
    expect(firstItem).toHaveProperty('id');
    expect(firstItem).toHaveProperty('title');
    expect(firstItem).toHaveProperty('price');
    expect(firstItem).toHaveProperty('category');
  });

  test('Orders database contains valid orders', () => {
    expect(ordersData.ORDERS_DATABASE).toBeDefined();
    expect(Array.isArray(ordersData.ORDERS_DATABASE)).toBe(true);
  });
});
