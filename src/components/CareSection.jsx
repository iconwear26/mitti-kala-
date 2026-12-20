export default function CareSection({ t }) {
  return (
    <section id="care" className="section-pad">
      <div className="container">
        <div>
          <p className="section-eyebrow">{t.care.eyebrow}</p>
          <h2 className="section-title">{t.care.title}</h2>
        </div>

        <div className="care-grid">
          {t.care.steps.map((step) => (
            <div className="care-card" key={step.num}>
              <div className="care-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
