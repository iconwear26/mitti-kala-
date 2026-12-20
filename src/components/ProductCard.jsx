import { useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';

export default function ProductCard({ product, lang, t, onAddToCart, onQuickView }) {
  const [justAdded, setJustAdded] = useState(false);

  const discountPercent =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  const handleAdd = () => {
    onAddToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          onClick={() => onQuickView(product)}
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

        <button
          type="button"
          className="quick-view-trigger"
          onClick={() => onQuickView(product)}
        >
          <Eye size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
          {t.catalog.quickView}
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta-top">
          <span>{product.packSize[lang]}</span>
          <span>{product.capacity[lang]}</span>
        </div>

        <h3 className="product-title" onClick={() => onQuickView(product)}>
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
