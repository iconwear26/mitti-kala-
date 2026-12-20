import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  lang,
  t,
  onUpdateQty,
  onRemove,
  onProceedCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const threshold = STORE_CONFIG.freeShippingThreshold;
  const remaining = Math.max(0, threshold - subtotal);
  const shipping = subtotal === 0 || remaining === 0 ? 0 : STORE_CONFIG.shippingCharge;
  const total = subtotal + shipping;
  const progressPct = Math.min(100, (subtotal / threshold) * 100);

  const whatsappSummary = encodeURIComponent(
    [
      `Namaste ${STORE_CONFIG.brandName.en}! I would like to place an order:`,
      ...cartItems.map(
        (i) => `• ${i.product.name[lang]} x ${i.qty} = ₹${i.product.price * i.qty}`
      ),
      `Subtotal: ₹${subtotal}`,
      `Shipping: ${shipping === 0 ? 'FREE' : `₹${shipping}`}`,
      `Total: ₹${total}`,
    ].join('\n')
  );

  return (
    <div className="backdrop-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>{t.cart.title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close bag">
            <X size={18} />
          </button>
        </div>

        {cartItems.length > 0 && (
          <div className="shipping-progress">
            <span>
              {remaining === 0
                ? t.cart.freeShippingUnlocked
                : t.cart.freeShippingAway.replace('{amount}', remaining)}
            </span>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        )}

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={42} style={{ margin: '0 auto 0.9rem', opacity: 0.45 }} />
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.4rem' }}>
                {t.cart.emptyTitle}
              </h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '1.25rem' }}>{t.cart.emptyDesc}</p>
              <button type="button" className="btn-primary" onClick={onClose}>
                {t.cart.browseBtn}
              </button>
            </div>
          ) : (
            cartItems.map(({ product, qty }) => (
              <div className="cart-item-row" key={product.id}>
                <img src={product.image} alt={product.name[lang]} className="cart-item-img" />
                <div style={{ display: 'grid', gap: '0.45rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.92rem', lineHeight: 1.3 }}>
                      {product.name[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label="Remove item"
                      style={{ color: 'var(--text-muted)', flexShrink: 0 }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {product.packSize[lang]} • ₹{product.price}
                  </span>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="qty-controls">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, qty + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <strong style={{ fontSize: '0.96rem' }}>₹{product.price * qty}</strong>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>{t.cart.subtotal}</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
              <span>{t.cart.shipping}</span>
              <span style={{ color: shipping === 0 ? 'var(--sage-natural)' : 'inherit', fontWeight: 600 }}>
                {shipping === 0 ? t.cart.free : `₹${shipping}`}
              </span>
            </div>
            <div className="summary-total">
              <span>{t.cart.total}</span>
              <span>₹{total}</span>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={onProceedCheckout}
            >
              {t.cart.checkoutBtn}
            </button>

            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${whatsappSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
              style={{ width: '100%' }}
            >
              <MessageCircle size={17} />
              {t.cart.whatsappCartBtn}
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
