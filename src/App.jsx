import { useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from './data/products';
import { UI_TEXT } from './data/translations';
import Header from './components/Header';
import Hero from './components/Hero';
import Pottery3DShowcase from './components/Pottery3DShowcase';
import CatalogSection from './components/CatalogSection';
import BenefitsSection from './components/BenefitsSection';
import BulkSection from './components/BulkSection';
import CareSection from './components/CareSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import CheckoutModal from './components/CheckoutModal';
import AiChatWidget from './components/AiChatWidget';

const CART_STORAGE_KEY = 'ramu-kullad-cart-v1';

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalViewMode, setModalViewMode] = useState('photo');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          return product ? { product, qty: Math.max(1, entry.qty || 1) } : null;
        })
        .filter(Boolean);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const minimal = cart.map((item) => ({ id: item.product.id, qty: item.qty }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(minimal));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  const t = UI_TEXT[lang];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = [
        item.name.en,
        item.name.hi,
        item.shortDesc.en,
        item.shortDesc.hi,
        item.category,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => a.featuredRank - b.featuredRank);
  }, [activeCategory, sortBy, searchQuery]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const handleUpdateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, qty: nextQty } : item))
    );
  };

  const handleRemoveItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleOpenProduct = (product, mode = 'photo') => {
    setModalViewMode(mode);
    setSelectedProduct(product);
  };

  const handleClearFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <>
      <Header
        lang={lang}
        onToggleLang={setLang}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        t={t}
      />

      <main>
        <Hero lang={lang} t={t} />

        <CatalogSection
          products={filteredProducts}
          lang={lang}
          t={t}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onClearFilters={handleClearFilters}
          onAddToCart={handleAddToCart}
          onQuickView={handleOpenProduct}
        />

        <Pottery3DShowcase lang={lang} />
        <BenefitsSection t={t} />
        <BulkSection key={lang} lang={lang} t={t} />
        <CareSection t={t} />
      </main>

      <Footer lang={lang} t={t} />

      <AiChatWidget
        key={lang}
        lang={lang}
        onAddToCart={handleAddToCart}
        onQuickView={handleOpenProduct}
      />

      <ProductModal
        key={`${selectedProduct?.id || 'none'}-${modalViewMode}`}
        product={selectedProduct}
        initialMode={modalViewMode}
        lang={lang}
        t={t}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        lang={lang}
        t={t}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onProceedCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cart}
        lang={lang}
        t={t}
        onOrderComplete={() => setCart([])}
      />
    </>
  );
}
