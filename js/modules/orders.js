/**
 * Order Tracking & Invoice Generation Module
 */
const TRACKING_STEPS = [
  { id: 'placed', label: 'Order Placed', icon: 'fa-check' },
  { id: 'processing', label: 'Processing', icon: 'fa-boxes-packing' },
  { id: 'shipped', label: 'Dispatched', icon: 'fa-truck-fast' },
  { id: 'out_for_delivery', label: 'Out for Delivery', icon: 'fa-motorcycle' },
  { id: 'delivered', label: 'Delivered', icon: 'fa-house-chimney-check' }
];

class OrderManager {
  constructor(initialOrders = []) {
    this.orders = initialOrders;
  }

  getOrders() {
    return this.orders;
  }

  getOrderById(id) {
    return this.orders.find(o => o.id === id || o.orderId === id || o.orderNumber === id);
  }

  getStepIndex(status) {
    const statusMap = {
      'pending': 0,
      'confirmed': 0,
      'processing': 1,
      'shipped': 2,
      'dispatched': 2,
      'out_for_delivery': 3,
      'delivered': 4,
      'completed': 4
    };
    const normalized = (status || '').toLowerCase();
    return statusMap[normalized] !== undefined ? statusMap[normalized] : 0;
  }

  generateInvoiceHTML(order) {
    if (!order) return '';
    const items = order.items || [];
    const subtotal = items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const tax = Number((subtotal * 0.08).toFixed(2));
    const shipping = order.shippingFee !== undefined ? order.shippingFee : 15.00;
    const total = Number((subtotal + tax + shipping).toFixed(2));

    return `
      <div id="invoice-printable" style="font-family: Arial, sans-serif; padding: 2rem; background: #ffffff; color: #1e293b; border-radius: 8px; max-width: 700px; margin: auto;">
        <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 1rem; margin-bottom: 1.5rem;">
          <div>
            <h2 style="color: #4f46e5; margin: 0;">AuraStore 3D Inc.</h2>
            <p style="margin: 0.25rem 0; color: #64748b; font-size: 0.85rem;">Official Tax Invoice & Receipt</p>
          </div>
          <div style="text-align: right;">
            <h3 style="margin: 0; color: #0f172a;">Invoice #${order.id || order.orderNumber || 'INV-001'}</h3>
            <p style="margin: 0.25rem 0; color: #64748b; font-size: 0.85rem;">Date: ${new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <div style="margin-bottom: 1.5rem;">
          <h4 style="margin-bottom: 0.5rem;">Billed To:</h4>
          <p style="margin: 0.15rem 0; font-size: 0.9rem;"><strong>Customer:</strong> ${order.customerName || 'Valued Customer'}</p>
          <p style="margin: 0.15rem 0; font-size: 0.9rem;"><strong>Email:</strong> ${order.customerEmail || 'customer@example.com'}</p>
          <p style="margin: 0.15rem 0; font-size: 0.9rem;"><strong>Status:</strong> ${order.status || 'Delivered'}</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem;">
          <thead>
            <tr style="background: #f8fafc; border-bottom: 1px solid #cbd5e1; text-align: left;">
              <th style="padding: 0.75rem;">Item</th>
              <th style="padding: 0.75rem; text-align: center;">Qty</th>
              <th style="padding: 0.75rem; text-align: right;">Price</th>
              <th style="padding: 0.75rem; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${items.map(item => `
              <tr style="border-bottom: 1px solid #f1f5f9;">
                <td style="padding: 0.75rem;">${item.title || item.name}</td>
                <td style="padding: 0.75rem; text-align: center;">${item.quantity || 1}</td>
                <td style="padding: 0.75rem; text-align: right;">$${Number(item.price).toFixed(2)}</td>
                <td style="padding: 0.75rem; text-align: right;">$${(Number(item.price) * (item.quantity || 1)).toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div style="display: flex; justify-content: flex-end;">
          <div style="width: 250px;">
            <div style="display: flex; justify-content: space-between; padding: 0.35rem 0;"><span>Subtotal:</span> <span>$${subtotal.toFixed(2)}</span></div>
            <div style="display: flex; justify-content: space-between; padding: 0.35rem 0;"><span>Estimated Tax (8%):</span> <span>$${tax.toFixed(2)}</span></div>
            <div style="display: flex; justify-content: space-between; padding: 0.35rem 0;"><span>Shipping:</span> <span>$${shipping.toFixed(2)}</span></div>
            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-top: 2px solid #0f172a; font-weight: bold; font-size: 1.1rem; color: #4f46e5;">
              <span>Total Paid:</span> <span>$${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { OrderManager, TRACKING_STEPS };
} else {
  window.OrderManager = OrderManager;
}
