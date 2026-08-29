/**
 * Wishlist Module - Manages saved/bookmarked items with localStorage persistence
 */
class WishlistManager {
  constructor() {
    this.storageKey = 'aura_wishlist';
    this.items = this.loadItems();
  }

  loadItems() {
    if (typeof localStorage === 'undefined') return [];
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading wishlist:', e);
      return [];
    }
  }

  saveItems() {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
      this.updateBadges();
    } catch (e) {
      console.error('Error saving wishlist:', e);
    }
  }

  addItem(product) {
    if (!product || !product.id) return false;
    const exists = this.items.some(item => item.id === product.id);
    if (!exists) {
      this.items.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
        rating: product.rating || 5.0,
        inStock: product.inStock !== false,
        addedAt: new Date().toISOString()
      });
      this.saveItems();
      return true;
    }
    return false;
  }

  removeItem(productId) {
    const initialLength = this.items.length;
    this.items = this.items.filter(item => item.id !== productId);
    if (this.items.length !== initialLength) {
      this.saveItems();
      return true;
    }
    return false;
  }

  toggleItem(product) {
    if (this.isInWishlist(product.id)) {
      this.removeItem(product.id);
      return { status: 'removed', count: this.items.length };
    } else {
      this.addItem(product);
      return { status: 'added', count: this.items.length };
    }
  }

  isInWishlist(productId) {
    return this.items.some(item => item.id === productId);
  }

  getItems() {
    return [...this.items];
  }

  getCount() {
    return this.items.length;
  }

  clear() {
    this.items = [];
    this.saveItems();
  }

  updateBadges() {
    if (typeof document === 'undefined') return;
    const badges = document.querySelectorAll('.wishlist-badge, #wishlist-count');
    const count = this.getCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = WishlistManager;
} else {
  window.WishlistManager = WishlistManager;
  window.wishlistManager = new WishlistManager();
}
