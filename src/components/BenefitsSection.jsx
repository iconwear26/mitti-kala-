import { Flame, Leaf, PackageCheck, ShieldCheck } from 'lucide-react';

const ICONS = [Leaf, ShieldCheck, Flame, PackageCheck];

export default function BenefitsSection({ t }) {
  return (
    <section id="benefits" className="section-pad benefits-band">
      <div className="container">
        <div>
          <p className="section-eyebrow">{t.benefits.eyebrow}</p>
          <h2 className="section-title">{t.benefits.title}</h2>
        </div>

        <div className="benefits-grid">
          {t.benefits.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div className="benefit-card" key={item.title}>
                <div className="benefit-icon">
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
