import { useState } from 'react';
import { Box, Check, Eye, Plus } from 'lucide-react';

export default function ProductCard({ product, lang, t, onAddToCart, onQuickView }) {
  const [justAdded, setJustAdded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const discountPercent =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  const handleAdd = () => {
    onAddToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -(py * 6), ry: px * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      className="product-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          tilt.rx !== 0 || tilt.ry !== 0
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-5px)`
            : undefined,
      }}
    >
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          onClick={() => onQuickView(product, 'photo')}
          style={{ cursor: 'pointer' }}
        />

        <div className="product-badges">
          {product.badge?.[lang] ? <span className="badge-tag">{product.badge[lang]}</span> : <span />}
          {discountPercent > 0 && (
            <span className="badge-discount">
              {discountPercent}% {t.catalog.off}
            </span>
          )}
        </div>

        <div className="card-quick-actions">
          <button
            type="button"
            className="quick-3d-trigger"
            onClick={() => onQuickView(product, '3d')}
            title={lang === 'hi' ? '3D में देखें' : 'Inspect 3D Model'}
          >
            <Box size={13} />
            3D
          </button>

          <button
            type="button"
            className="quick-view-trigger"
            onClick={() => onQuickView(product, 'photo')}
          >
            <Eye size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
            {t.catalog.quickView}
          </button>
        </div>
      </div>

      <div className="product-body">
        <div className="product-meta-top">
          <span>{product.packSize[lang]}</span>
          <span>{product.capacity[lang]}</span>
        </div>

        <h3 className="product-title" onClick={() => onQuickView(product, 'photo')}>
          {product.name[lang]}
        </h3>

        <p className="product-desc">{product.shortDesc[lang]}</p>

        <div className="product-footer">
          <div className="price-block">
            <span className="price-current">₹{product.price}</span>
            {product.mrp > product.price && (
              <span className="price-mrp">₹{product.mrp}</span>
            )}
          </div>

          <button
            type="button"
            className={`add-btn ${justAdded ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {justAdded ? <Check size={15} /> : <Plus size={15} />}
            {justAdded ? t.catalog.added : t.catalog.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
}
