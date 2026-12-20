import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

export default function Header({
  lang,
  onToggleLang,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  t,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="announcement-bar">{t.announcement}</div>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-logo">
            <div className="brand-mark" aria-hidden="true">
              {/* Custom Minimal Kulhad Silhouette */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 5h14l-1.8 12.2a2.5 2.5 0 0 1-2.5 2.1H9.3a2.5 2.5 0 0 1-2.5-2.1L5 5Z" />
                <path d="M4.5 5h15" strokeLinecap="round" />
                <path d="M8.5 11.5h7" strokeLinecap="round" opacity="0.7" />
              </svg>
            </div>
            <div className="brand-text-wrap">
              <span className="brand-name">{STORE_CONFIG.brandName[lang]}</span>
              <span className="brand-sub">{STORE_CONFIG.tagline[lang]}</span>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#shop" className="nav-link">{t.nav.shop}</a>
            <a href="#studio-3d" className="nav-link">{t.nav.studio3d}</a>
            <a href="#benefits" className="nav-link">{t.nav.benefits}</a>
            <a href="#bulk" className="nav-link">{t.nav.bulk}</a>
            <a href="#care" className="nav-link">{t.nav.care}</a>
          </nav>

          <div className="header-actions">
            <div className="lang-toggle" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => onToggleLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'hi' ? 'active' : ''}`}
                onClick={() => onToggleLang('hi')}
              >
                हिं
              </button>
            </div>

            <button
              type="button"
              className="icon-btn"
              aria-label="Toggle search"
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>

            <button type="button" className="cart-btn" onClick={onOpenCart}>
              <ShoppingBag size={18} />
              <span className="cart-btn-label">{t.nav.cart}</span>
              <span className="cart-count">{cartCount}</span>
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="header-search-bar">
            <div className="container">
              <div className="search-input-wrap">
                <Search size={18} />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    const shopEl = document.getElementById('shop');
                    if (shopEl && e.target.value.length === 1) {
                      shopEl.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  placeholder={t.nav.searchPlaceholder}
                  autoFocus
                />
                {searchQuery && (
                  <button type="button" onClick={() => onSearchChange('')} aria-label="Clear search">
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#shop" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.shop}
          </a>
          <a href="#studio-3d" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.studio3d}
          </a>
          <a href="#benefits" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.benefits}
          </a>
          <a href="#bulk" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.bulk}
          </a>
          <a href="#care" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.care}
          </a>
        </div>
      </header>
    </>
  );
}
