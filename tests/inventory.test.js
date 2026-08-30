const InventoryTracker = require('../js/modules/inventory_tracker.js');

describe('Inventory Tracker & Stock Alerts Unit Tests', () => {
  let tracker;

  beforeEach(() => {
    tracker = new InventoryTracker({
      '101': 15,
      '102': 3,
      '103': 0
    });
  });

  test('Should return accurate stock counts and statuses', () => {
    expect(tracker.getStock('101')).toBe(15);
    expect(tracker.getStockStatus('101').status).toBe('in_stock');

    expect(tracker.getStock('102')).toBe(3);
    expect(tracker.getStockStatus('102').status).toBe('low_stock');

    expect(tracker.getStock('103')).toBe(0);
    expect(tracker.getStockStatus('103').status).toBe('out_of_stock');
  });

  test('Should reserve available stock successfully', () => {
    const res = tracker.reserveStock('101', 5);
    expect(res.success).toBe(true);
    expect(res.remainingStock).toBe(10);
  });

  test('Should reject reservations when requested quantity exceeds available stock', () => {
    const res = tracker.reserveStock('102', 10);
    expect(res.success).toBe(false);
    expect(res.message).toContain('Insufficient stock');
  });

  test('Should release reserved stock back into inventory', () => {
    tracker.releaseStock('103', 2);
    expect(tracker.getStock('103')).toBe(2);
    expect(tracker.getStockStatus('103').status).toBe('low_stock');
  });

  test('Should register restock notifications for out-of-stock items', () => {
    const res = tracker.subscribeRestockNotification('103', 'customer@example.com');
    expect(res.success).toBe(true);
    expect(tracker.getSubscribers('103')).toContain('customer@example.com');
  });

  test('Should throw error for invalid restock email', () => {
    expect(() => {
      tracker.subscribeRestockNotification('103', 'invalid-email');
    }).toThrow('Valid email address is required');
  });
});
