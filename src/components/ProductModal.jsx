import { useState } from 'react';
import { Box, Image as ImageIcon, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import Pottery3DCanvas, { FINISH_OPTIONS, getModelForCategory } from './Pottery3DCanvas';

export default function ProductModal({
  product,
  initialMode = 'photo',
  lang,
  t,
  onClose,
  onAddToCart,
}) {
  const [qty, setQty] = useState(1);
  const [viewMode, setViewMode] = useState(initialMode);
  const [finishId, setFinishId] = useState('terracotta');

  if (!product) return null;

  const modelId = getModelForCategory(product.category, product.id);
  const whatsappText = encodeURIComponent(
    `Namaste ${STORE_CONFIG.brandName.en}! I want to order/enquire about:\n• ${product.name[lang]} (Qty: ${qty})\n• Price: ₹${product.price * qty}`
  );
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${whatsappText}`;

  return (
    <div className="modal-center-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="product-modal-grid">
          <div className="product-modal-img" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
            <div className="modal-view-tabs">
              <button
                type="button"
                className={`modal-view-tab ${viewMode === 'photo' ? 'active' : ''}`}
                onClick={() => setViewMode('photo')}
              >
                <ImageIcon size={14} />
                {lang === 'hi' ? 'फोटो' : 'Photo'}
              </button>
              <button
                type="button"
                className={`modal-view-tab ${viewMode === '3d' ? 'active' : ''}`}
                onClick={() => setViewMode('3d')}
              >
                <Box size={14} />
                {lang === 'hi' ? '3D मॉडल' : '3D Model'}
              </button>
            </div>

            {viewMode === '3d' ? (
              <div className="modal-3d-wrap">
                <Pottery3DCanvas modelId={modelId} finishId={finishId} height={340} />
                <div className="modal-3d-finishes">
                  {FINISH_OPTIONS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFinishId(f.id)}
                      className={`hero-swatch ${finishId === f.id ? 'active' : ''}`}
                      style={{ background: f.color }}
                      title={f.label[lang]}
                    />
                  ))}
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', marginLeft: 4 }}>
                    {lang === 'hi' ? 'घुमाकर देखें' : 'Drag 360°'}
                  </span>
                </div>
              </div>
            ) : (
              <img src={product.image} alt={product.name[lang]} style={{ flex: 1 }} />
            )}
          </div>

          <div className="product-modal-info">
            <div>
              {product.badge?.[lang] && (
                <span className="hero-badge" style={{ marginBottom: '0.55rem' }}>
                  {product.badge[lang]}
                </span>
              )}
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', lineHeight: 1.2 }}>
                {product.name[lang]}
              </h2>
            </div>

            <div className="price-block">
              <span className="price-current" style={{ fontSize: '1.45rem' }}>
                ₹{product.price}
              </span>
              {product.mrp > product.price && (
                <span className="price-mrp">₹{product.mrp}</span>
              )}
            </div>

            <p style={{ fontSize: '0.92rem', color: 'var(--text-body)' }}>
              {product.description[lang]}
            </p>

            <div className="spec-grid">
              <div>
                <span className="spec-label">{t.productModal.capacity}</span>
                <span className="spec-val">{product.capacity[lang]}</span>
              </div>
              <div>
                <span className="spec-label">{t.productModal.packSize}</span>
                <span className="spec-val">{product.packSize[lang]}</span>
              </div>
              <div>
                <span className="spec-label">{t.productModal.material}</span>
                <span className="spec-val">{product.material[lang]}</span>
              </div>
              <div>
                <span className="spec-label">{t.productModal.careTip}</span>
                <span className="spec-val">{product.careTip[lang]}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.2rem' }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--sage-natural)', fontWeight: 600 }}>
                {t.productModal.inStock}
              </span>

              <div className="qty-controls">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">
                  <Minus size={14} />
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase">
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.65rem', marginTop: '0.4rem' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
              >
                <ShoppingBag size={17} />
                {t.productModal.addToCart} — ₹{product.price * qty}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
              >
                <MessageCircle size={17} />
                {t.productModal.orderWhatsApp}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
