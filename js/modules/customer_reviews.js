/**
 * Customer Reviews & Rating Module
 */
class ReviewManager {
  constructor(initialReviews = []) {
    this.reviews = initialReviews;
    this.storageKey = 'aura_customer_reviews';
    this.loadFromStorage();
  }

  loadFromStorage() {
    if (typeof localStorage === 'undefined') return;
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        this.reviews = [...this.reviews, ...parsed];
      }
    } catch (e) {
      console.error('Error loading reviews from storage:', e);
    }
  }

  saveToStorage(newReview) {
    if (typeof localStorage === 'undefined') return;
    try {
      let custom = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
      custom.push(newReview);
      localStorage.setItem(this.storageKey, JSON.stringify(custom));
    } catch (e) {
      console.error('Error saving review to storage:', e);
    }
  }

  getReviewsByProductId(productId) {
    return this.reviews.filter(r => r.productId === Number(productId) || r.productId === String(productId));
  }

  addReview(productId, reviewData) {
    const { author, rating, title, comment, verified = true } = reviewData;

    if (!author || !rating || !comment) {
      throw new Error('Author, rating (1-5), and comment are required.');
    }

    const numRating = Number(rating);
    if (numRating < 1 || numRating > 5) {
      throw new Error('Rating must be between 1 and 5.');
    }

    const newReview = {
      id: 'REV-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      productId: Number(productId),
      author: author.trim(),
      rating: numRating,
      title: title ? title.trim() : '',
      comment: comment.trim(),
      verified: Boolean(verified),
      helpfulCount: 0,
      createdAt: new Date().toISOString()
    };

    this.reviews.unshift(newReview);
    this.saveToStorage(newReview);
    return newReview;
  }

  voteHelpful(reviewId) {
    const review = this.reviews.find(r => r.id === reviewId);
    if (review) {
      review.helpfulCount = (review.helpfulCount || 0) + 1;
      return review.helpfulCount;
    }
    return null;
  }

  getRatingBreakdown(productId) {
    const productReviews = this.getReviewsByProductId(productId);
    const total = productReviews.length;
    if (total === 0) {
      return {
        averageRating: 0,
        totalReviews: 0,
        distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
      };
    }

    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;

    productReviews.forEach(r => {
      const rounded = Math.min(5, Math.max(1, Math.round(r.rating)));
      counts[rounded] = (counts[rounded] || 0) + 1;
      sum += r.rating;
    });

    const average = Number((sum / total).toFixed(1));

    return {
      averageRating: average,
      totalReviews: total,
      distribution: {
        5: Math.round((counts[5] / total) * 100),
        4: Math.round((counts[4] / total) * 100),
        3: Math.round((counts[3] / total) * 100),
        2: Math.round((counts[2] / total) * 100),
        1: Math.round((counts[1] / total) * 100)
      }
    };
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ReviewManager;
} else {
  window.ReviewManager = ReviewManager;
}
