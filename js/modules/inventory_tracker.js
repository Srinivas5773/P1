/**
 * Live Inventory & Stock Alerts Module
 */
class InventoryTracker {
  constructor(initialStock = {}) {
    this.stockMap = new Map(Object.entries(initialStock));
    this.restockSubscribers = new Map();
    this.lowStockThreshold = 5;
  }

  setStock(productId, quantity) {
    this.stockMap.set(String(productId), Math.max(0, parseInt(quantity, 10) || 0));
  }

  getStock(productId) {
    const key = String(productId);
    return this.stockMap.has(key) ? this.stockMap.get(key) : 10; // Default fallback stock: 10
  }

  reserveStock(productId, quantity = 1) {
    const current = this.getStock(productId);
    if (current >= quantity) {
      this.setStock(productId, current - quantity);
      return { success: true, remainingStock: current - quantity };
    }
    return { success: false, message: 'Insufficient stock available.', remainingStock: current };
  }

  releaseStock(productId, quantity = 1) {
    const current = this.getStock(productId);
    this.setStock(productId, current + quantity);
    return this.getStock(productId);
  }

  getStockStatus(productId) {
    const qty = this.getStock(productId);
    if (qty === 0) {
      return { status: 'out_of_stock', label: 'Out of Stock', color: '#ef4444', canOrder: false, count: 0 };
    }
    if (qty <= this.lowStockThreshold) {
      return { status: 'low_stock', label: `Only ${qty} left in stock!`, color: '#f59e0b', canOrder: true, count: qty };
    }
    return { status: 'in_stock', label: 'In Stock', color: '#10b981', canOrder: true, count: qty };
  }

  subscribeRestockNotification(productId, email) {
    if (!email || !email.includes('@')) {
      throw new Error('Valid email address is required for restock alerts.');
    }
    const key = String(productId);
    if (!this.restockSubscribers.has(key)) {
      this.restockSubscribers.set(key, new Set());
    }
    this.restockSubscribers.get(key).add(email.trim().toLowerCase());
    return {
      success: true,
      message: `You're on the list! We'll notify ${email} as soon as this item is back in stock.`
    };
  }

  getSubscribers(productId) {
    const key = String(productId);
    return this.restockSubscribers.has(key) ? Array.from(this.restockSubscribers.get(key)) : [];
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = InventoryTracker;
} else {
  window.InventoryTracker = InventoryTracker;
}
