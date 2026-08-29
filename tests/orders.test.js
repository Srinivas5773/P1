const { OrderManager, TRACKING_STEPS } = require('../js/modules/orders.js');

describe('Order Tracking & Invoice Generator Unit Tests', () => {
  const mockOrders = [
    {
      id: 'ORD-101',
      customerName: 'Alex Mercer',
      customerEmail: 'alex@example.com',
      status: 'Shipped',
      shippingFee: 15.00,
      items: [
        { title: 'Cyberpunk Jacket', price: 150.00, quantity: 1 },
        { title: 'Neon Sneakers', price: 100.00, quantity: 2 }
      ]
    },
    {
      id: 'ORD-102',
      customerName: 'Jane Doe',
      status: 'Delivered',
      shippingFee: 0.00,
      items: [
        { title: 'Smart Ring', price: 200.00, quantity: 1 }
      ]
    }
  ];

  let manager;

  beforeEach(() => {
    manager = new OrderManager(mockOrders);
  });

  test('Should retrieve all loaded orders', () => {
    const orders = manager.getOrders();
    expect(orders.length).toBe(2);
  });

  test('Should find order by ID', () => {
    const order = manager.getOrderById('ORD-101');
    expect(order).toBeDefined();
    expect(order.customerName).toBe('Alex Mercer');
  });

  test('Should map order status to accurate progress step indices', () => {
    expect(manager.getStepIndex('pending')).toBe(0);
    expect(manager.getStepIndex('processing')).toBe(1);
    expect(manager.getStepIndex('shipped')).toBe(2);
    expect(manager.getStepIndex('out_for_delivery')).toBe(3);
    expect(manager.getStepIndex('delivered')).toBe(4);
  });

  test('Should generate formatted printable HTML invoice with taxes and totals', () => {
    const order = manager.getOrderById('ORD-101');
    const invoiceHtml = manager.generateInvoiceHTML(order);

    expect(invoiceHtml).toContain('ORD-101');
    expect(invoiceHtml).toContain('Alex Mercer');
    expect(invoiceHtml).toContain('Cyberpunk Jacket');
    expect(invoiceHtml).toContain('Total Paid');
    expect(invoiceHtml).toContain('350.00'); // 150 + 200 subtotal
  });
});
