import { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

export default function BulkSection({ lang, t }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    itemType: lang === 'hi' ? 'चाय कुल्हड़ (थोक)' : 'Chai Kullads (Wholesale)',
    quantity: '',
    notes: '',
  });
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const itemOptions =
    lang === 'hi'
      ? [
          'चाय कुल्हड़ (₹2.40–₹3.20/पीस थोक)',
          'लस्सी कुल्हड़ / लंबा गिलास',
          'चाय केतली व कप सेट',
          'मिट्टी हांडी व कैसरोल',
          'टेराकोटा गमले व सजावटी फव्वारा',
        ]
      : [
          'Chai Kullads (₹2.40–₹3.20/pc Wholesale)',
          'Lassi Kullads & Tall Clay Tumblers',
          'Terracotta Tea Kettle & Cup Sets',
          'Mitti Cooking Handis & Casseroles',
          'Garden Planters, Fountains & Decor',
        ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      `Namaste ${STORE_CONFIG.brandName.en}! Bulk / Wholesale Inquiry:`,
      `• Name / Business: ${form.name}`,
      `• Phone: ${form.phone}`,
      `• Item: ${form.itemType}`,
      `• Approx Qty: ${form.quantity}`,
      form.notes ? `• Notes: ${form.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="bulk" className="section-pad">
      <div className="container">
        <div className="bulk-card">
          <div>
            <p className="section-eyebrow" style={{ color: '#e8a864' }}>
              {t.bulk.eyebrow}
            </p>
            <h2 className="section-title">{t.bulk.title}</h2>
            <p className="bulk-desc">{t.bulk.description}</p>
            <ul className="bulk-list">
              {t.bulk.highlights.map((hl) => (
                <li key={hl}>
                  <CheckCircle2 size={18} />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bulk-form-panel">
            <h3>{t.bulk.formTitle}</h3>

            {whatsappUrl ? (
              <div style={{ display: 'grid', gap: '0.9rem', padding: '0.8rem 0' }}>
                <p style={{ fontWeight: 700, color: 'var(--sage-natural)', fontSize: '1.05rem' }}>
                  {t.bulk.submittedTitle}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-body)' }}>
                  {t.bulk.submittedMsg}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-btn"
                >
                  <MessageCircle size={17} />
                  {t.bulk.openWhatsApp}
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setWhatsappUrl('')}
                >
                  {lang === 'hi' ? 'नई पूछताछ लिखें' : 'Send another inquiry'}
                </button>
              </div>
            ) : (
              <form className="form-stack" onSubmit={handleSubmit}>
                <input
                  required
                  className="form-input"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t.bulk.namePlaceholder}
                />
                <input
                  required
                  className="form-input"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={t.bulk.phonePlaceholder}
                />
                <select
                  className="form-select"
                  value={form.itemType}
                  onChange={(e) => setForm({ ...form, itemType: e.target.value })}
                  aria-label={t.bulk.itemLabel}
                >
                  {itemOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <input
                  required
                  className="form-input"
                  type="text"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  placeholder={t.bulk.qtyPlaceholder}
                />
                <textarea
                  rows="2"
                  className="form-textarea"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder={t.bulk.notesPlaceholder}
                />
                <button type="submit" className="whatsapp-btn" style={{ width: '100%', padding: '0.85rem' }}>
                  <MessageCircle size={17} />
                  {t.bulk.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
