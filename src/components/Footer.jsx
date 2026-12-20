import { MapPin, Mail, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

export default function Footer({ lang, t }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">{STORE_CONFIG.brandName[lang]}</div>
            <p style={{ fontSize: '0.9rem', maxWidth: '42ch', color: 'rgba(250, 245, 238, 0.78)' }}>
              {t.footer.about}
            </p>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.quickLinks}</h3>
            <ul className="footer-links">
              <li><a href="#shop">{t.nav.shop}</a></li>
              <li><a href="#benefits">{t.nav.benefits}</a></li>
              <li><a href="#bulk">{t.nav.bulk}</a></li>
              <li><a href="#care">{t.nav.care}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.contactTitle}</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} />
                <span>{STORE_CONFIG.phone}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={15} />
                <span>{STORE_CONFIG.email}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={15} />
                <span>{STORE_CONFIG.location[lang]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {STORE_CONFIG.brandName[lang]}
          </span>
          <span>
            {t.footer.copyright} •{' '}
            <a
              href="https://www.youtube.com/watch?v=sRO-LXed3Rw"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'underline', opacity: 0.85 }}
            >
              {lang === 'hi' ? 'चाय वीडियो क्रेडिट (CC BY)' : 'Chai Backdrop Clip (CC BY)'}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
