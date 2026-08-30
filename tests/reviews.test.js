const ReviewManager = require('../js/modules/customer_reviews.js');

describe('Customer Reviews & Rating System Unit Tests', () => {
  let manager;

  beforeEach(() => {
    manager = new ReviewManager([
      { id: '1', productId: 101, author: 'Alice', rating: 5, comment: 'Amazing 3D headset!', helpfulCount: 4 },
      { id: '2', productId: 101, author: 'Bob', rating: 4, comment: 'Very good quality.', helpfulCount: 1 },
      { id: '3', productId: 101, author: 'Charlie', rating: 5, comment: 'Best purchase ever!', helpfulCount: 0 }
    ]);
  });

  test('Should fetch reviews for a specific product ID', () => {
    const reviews = manager.getReviewsByProductId(101);
    expect(reviews.length).toBe(3);
    expect(reviews[0].author).toBe('Alice');
  });

  test('Should add a new validated review', () => {
    const newRev = manager.addReview(101, {
      author: 'David',
      rating: 5,
      title: 'Flawless!',
      comment: 'Super fast shipping and crystal clear sound.'
    });

    expect(newRev).toBeDefined();
    expect(newRev.author).toBe('David');
    expect(newRev.rating).toBe(5);
    expect(manager.getReviewsByProductId(101).length).toBe(4);
  });

  test('Should reject review with invalid rating', () => {
    expect(() => {
      manager.addReview(101, { author: 'Eve', rating: 6, comment: 'Too high' });
    }).toThrow('Rating must be between 1 and 5.');
  });

  test('Should increment helpful upvotes', () => {
    const count = manager.voteHelpful('1');
    expect(count).toBe(5);
  });

  test('Should calculate accurate rating breakdown and percentages', () => {
    const breakdown = manager.getRatingBreakdown(101);
    expect(breakdown.totalReviews).toBe(3);
    expect(breakdown.averageRating).toBe(4.7); // (5+4+5)/3 = 4.666 -> 4.7
    expect(breakdown.distribution[5]).toBe(67); // 2 out of 3 = 67%
    expect(breakdown.distribution[4]).toBe(33); // 1 out of 3 = 33%
  });
});
