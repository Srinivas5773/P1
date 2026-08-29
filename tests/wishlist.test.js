const WishlistManager = require('../js/modules/wishlist.js');

describe('Wishlist Manager Unit Tests', () => {
  let manager;

  beforeEach(() => {
    manager = new WishlistManager();
    manager.clear();
  });

  test('Should add items to wishlist', () => {
    const product = { id: 101, title: 'VR Headset Pro', price: 299.99, category: 'Gaming' };
    const success = manager.addItem(product);
    expect(success).toBe(true);
    expect(manager.getCount()).toBe(1);
    expect(manager.isInWishlist(101)).toBe(true);
  });

  test('Should prevent duplicate items in wishlist', () => {
    const product = { id: 102, title: 'Cyber Keyboard', price: 129.99, category: 'Electronics' };
    manager.addItem(product);
    const retry = manager.addItem(product);
    expect(retry).toBe(false);
    expect(manager.getCount()).toBe(1);
  });

  test('Should remove item from wishlist', () => {
    const product = { id: 103, title: 'Smart Watch 3D', price: 199.99 };
    manager.addItem(product);
    expect(manager.getCount()).toBe(1);
    const removed = manager.removeItem(103);
    expect(removed).toBe(true);
    expect(manager.getCount()).toBe(0);
  });

  test('Should toggle items accurately', () => {
    const product = { id: 104, title: 'Drone Pro', price: 499.99 };
    const res1 = manager.toggleItem(product);
    expect(res1.status).toBe('added');
    expect(manager.isInWishlist(104)).toBe(true);

    const res2 = manager.toggleItem(product);
    expect(res2.status).toBe('removed');
    expect(manager.isInWishlist(104)).toBe(false);
  });

  test('Should clear entire wishlist', () => {
    manager.addItem({ id: 1, title: 'Item 1', price: 10 });
    manager.addItem({ id: 2, title: 'Item 2', price: 20 });
    expect(manager.getCount()).toBe(2);
    manager.clear();
    expect(manager.getCount()).toBe(0);
  });
});
