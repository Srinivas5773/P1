const { CouponManager, COUPON_REGISTRY } = require('../js/modules/coupons.js');

describe('Coupon & Discount Engine Unit Tests', () => {
  let manager;

  beforeEach(() => {
    manager = new CouponManager();
  });

  test('Should load all available default coupons', () => {
    const coupons = manager.getAvailableCoupons();
    expect(coupons.length).toBe(Object.keys(COUPON_REGISTRY).length);
    expect(coupons.some(c => c.code === 'SAVE20')).toBe(true);
  });

  test('Should reject invalid coupon codes', () => {
    const result = manager.validateCoupon('NONEXISTENT_CODE', 100);
    expect(result.valid).toBe(false);
    expect(result.message).toContain('Invalid coupon code');
  });

  test('Should reject coupon if cart subtotal does not meet minSpend', () => {
    const result = manager.validateCoupon('SAVE20', 30); // Requires 
    expect(result.valid).toBe(false);
    expect(result.message).toContain('Minimum order subtotal');
  });

  test('Should correctly calculate percentage discounts (SAVE20)', () => {
    const subtotal = 100;
    const shipping = 15;
    const result = manager.applyCoupon('SAVE20', subtotal, shipping);
    expect(result.success).toBe(true);
    expect(result.discountAmount).toBe(20);
    expect(result.finalTotal).toBe(95); // 100 - 20 + 15
  });

  test('Should correctly calculate fixed discounts (WELCOME10)', () => {
    const subtotal = 50;
    const shipping = 10;
    const result = manager.applyCoupon('WELCOME10', subtotal, shipping);
    expect(result.success).toBe(true);
    expect(result.discountAmount).toBe(10);
    expect(result.finalTotal).toBe(50); // 50 - 10 + 10
  });

  test('Should correctly apply Free Shipping coupon (FREESHIP)', () => {
    const subtotal = 40;
    const shipping = 15;
    const result = manager.applyCoupon('FREESHIP', subtotal, shipping);
    expect(result.success).toBe(true);
    expect(result.shipping).toBe(0);
    expect(result.finalTotal).toBe(40);
  });

  test('Should clear active coupon on removeCoupon()', () => {
    manager.applyCoupon('SAVE20', 100, 10);
    expect(manager.getActiveCoupon()).not.toBeNull();
    manager.removeCoupon();
    expect(manager.getActiveCoupon()).toBeNull();
  });
});
