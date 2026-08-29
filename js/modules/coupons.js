/**
 * Coupon & Discount Engine - Handles promotional vouchers and checkout savings
 */
const COUPON_REGISTRY = {
  'SAVE20': {
    code: 'SAVE20',
    type: 'percentage',
    value: 20,
    minSpend: 50,
    description: '20% off on orders over \'
  },
  'WELCOME10': {
    code: 'WELCOME10',
    type: 'fixed',
    value: 10,
    minSpend: 30,
    description: '\ flat discount on orders over \'
  },
  'FREESHIP': {
    code: 'FREESHIP',
    type: 'shipping',
    value: 100,
    minSpend: 25,
    description: 'Free Shipping on orders over \'
  },
  'CYBER50': {
    code: 'CYBER50',
    type: 'fixed',
    value: 50,
    minSpend: 250,
    description: '\ mega savings on orders over \'
  }
};

class CouponManager {
  constructor() {
    this.coupons = { ...COUPON_REGISTRY };
    this.activeCoupon = null;
  }

  getAvailableCoupons() {
    return Object.values(this.coupons);
  }

  validateCoupon(code, subtotal = 0) {
    if (!code) return { valid: false, message: 'Please enter a coupon code.' };
    const normalizedCode = code.trim().toUpperCase();
    const coupon = this.coupons[normalizedCode];

    if (!coupon) {
      return { valid: false, message: 'Invalid coupon code. Please check and try again.' };
    }

    if (subtotal < coupon.minSpend) {
      return {
        valid: false,
        message: Minimum order subtotal of \{coupon.minSpend} required for this coupon.
      };
    }

    return { valid: true, coupon };
  }

  applyCoupon(code, subtotal = 0, shipping = 15) {
    const validation = this.validateCoupon(code, subtotal);
    if (!validation.valid) {
      return {
        success: false,
        message: validation.message,
        subtotal,
        discountAmount: 0,
        shipping,
        finalTotal: subtotal + shipping
      };
    }

    const coupon = validation.coupon;
    this.activeCoupon = coupon;
    let discountAmount = 0;
    let finalShipping = shipping;

    if (coupon.type === 'percentage') {
      discountAmount = (subtotal * coupon.value) / 100;
    } else if (coupon.type === 'fixed') {
      discountAmount = Math.min(coupon.value, subtotal);
    } else if (coupon.type === 'shipping') {
      finalShipping = 0;
      discountAmount = shipping;
    }

    const finalTotal = Math.max(0, subtotal - (coupon.type === 'shipping' ? 0 : discountAmount) + finalShipping);

    return {
      success: true,
      message: Coupon  applied successfully!,
      coupon,
      subtotal,
      discountAmount: Number(discountAmount.toFixed(2)),
      shipping: finalShipping,
      finalTotal: Number(finalTotal.toFixed(2))
    };
  }

  getActiveCoupon() {
    return this.activeCoupon;
  }

  removeCoupon() {
    this.activeCoupon = null;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CouponManager, COUPON_REGISTRY };
} else {
  window.CouponManager = CouponManager;
  window.couponManager = new CouponManager();
}
