import { useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  lang,
  t,
  onOrderComplete,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    payment: 'cod',
  });
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const shipping =
    subtotal === 0 || subtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.shippingCharge;
  const total = subtotal + shipping;

  const handleConfirm = (e) => {
    e.preventDefault();
    const orderId = `MK-${Math.floor(10000 + Math.random() * 90000)}`;
    const itemsSnapshot = [...cartItems];
    setConfirmedOrder({
      orderId,
      total,
      payment: form.payment,
      customer: { ...form },
      items: itemsSnapshot,
    });
    onOrderComplete();
  };

  const handleCloseModal = () => {
    setConfirmedOrder(null);
    onClose();
  };

  const buildWhatsAppOrderUrl = (order) => {
    const lines = [
      `Namaste ${STORE_CONFIG.brandName.en}! New Order #${order.orderId}:`,
      ...order.items.map(
        (i) => `• ${i.product.name[lang]} x ${i.qty} = ₹${i.product.price * i.qty}`
      ),
      `Total Payable: ₹${order.total} (${order.payment.toUpperCase()})`,
      `Name: ${order.customer.name}`,
      `Phone: ${order.customer.phone}`,
      `Address: ${order.customer.address}, ${order.customer.city} - ${order.customer.pincode}`,
    ];
    return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div className="modal-center-overlay" onClick={handleCloseModal} role="dialog" aria-modal="true">
      <div
        className="modal-card"
        style={{ width: 'min(100%, 540px)', padding: '1.75rem' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close-btn" onClick={handleCloseModal} aria-label="Close">
          <X size={18} />
        </button>

        {confirmedOrder ? (
          <div style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
            <CheckCircle2
              size={52}
              style={{ color: 'var(--sage-natural)', margin: '0 auto 0.85rem' }}
            />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', marginBottom: '0.5rem' }}>
              {t.checkout.successTitle}
            </h2>
            <p style={{ color: 'var(--text-body)', fontSize: '0.94rem', marginBottom: '1rem' }}>
              {t.checkout.successDesc}
            </p>

            <div
              style={{
                background: 'var(--bg-cream)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '0.9rem',
                marginBottom: '1.25rem',
              }}
            >
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>
                {t.checkout.orderIdLabel}
              </span>
              <strong style={{ fontSize: '1.2rem', letterSpacing: '0.04em' }}>
                {confirmedOrder.orderId}
              </strong>
              <p style={{ fontSize: '0.88rem', marginTop: '0.3rem' }}>
                ₹{confirmedOrder.total} • {confirmedOrder.payment === 'upi' ? t.checkout.upi : t.checkout.cod}
              </p>
              {confirmedOrder.payment === 'upi' && (
                <p style={{ fontSize: '0.82rem', color: 'var(--clay-primary)', marginTop: '0.35rem', fontWeight: 600 }}>
                  UPI ID: {STORE_CONFIG.upiId}
                </p>
              )}
            </div>

            <div style={{ display: 'grid', gap: '0.65rem' }}>
              <a
                href={buildWhatsAppOrderUrl(confirmedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
              >
                <MessageCircle size={17} />
                {t.checkout.sendWhatsApp}
              </a>
              <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                {t.checkout.continueBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} style={{ display: 'grid', gap: '0.9rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
              {t.checkout.title}
            </h2>

            <div style={{ display: 'grid', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>{t.checkout.nameLabel}</label>
              <input
                required
                className="form-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>{t.checkout.phoneLabel}</label>
              <input
                required
                type="tel"
                className="form-input"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>{t.checkout.addressLabel}</label>
              <textarea
                required
                rows="2"
                className="form-textarea"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>{t.checkout.cityLabel}</label>
                <input
                  required
                  className="form-input"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div style={{ display: 'grid', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>{t.checkout.pincodeLabel}</label>
                <input
                  required
                  pattern="[0-9]{6}"
                  title="6-digit PIN code"
                  className="form-input"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.45rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>{t.checkout.paymentLabel}</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                <button
                  type="button"
                  className={`pill-btn ${form.payment === 'cod' ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, payment: 'cod' })}
                >
                  {t.checkout.cod}
                </button>
                <button
                  type="button"
                  className={`pill-btn ${form.payment === 'upi' ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, payment: 'upi' })}
                >
                  {t.checkout.upi}
                </button>
              </div>
            </div>

            <div className="summary-total" style={{ marginTop: '0.25rem' }}>
              <span>{t.cart.total}</span>
              <span>₹{total}</span>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              {t.checkout.placeOrder} — ₹{total}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
