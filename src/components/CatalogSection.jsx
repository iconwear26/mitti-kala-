import { CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';

export default function CatalogSection({
  products,
  lang,
  t,
  activeCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  searchQuery,
  onClearFilters,
  onAddToCart,
  onQuickView,
}) {
  return (
    <section id="shop" className="section-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">{t.catalog.eyebrow}</p>
            <h2 className="section-title">{t.catalog.title}</h2>
            <p className="section-subtitle">{t.catalog.subtitle}</p>
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="category-pills" role="tablist" aria-label="Product categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>

          <div className="sort-box">
            <label htmlFor="sort-select">{t.catalog.sortLabel}</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="price-asc">{t.catalog.sortPriceLow}</option>
              <option value="price-desc">{t.catalog.sortPriceHigh}</option>
            </select>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <p style={{ marginBottom: '1rem', fontSize: '1.05rem' }}>
              {t.catalog.noResults} {searchQuery ? `"${searchQuery}"` : ''}
            </p>
            <button type="button" className="btn-secondary" onClick={onClearFilters}>
              {t.catalog.clearSearch}
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                lang={lang}
                t={t}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
