import "./focus.css";
import {
  BUSINESS_LINES, SCALE_STEPS, CUSTOM_SERVICES, CUSTOM_NEEDED, CUSTOM_STEPS,
} from "./focusData.js";

export default function Focus({ openQuote }) {
  return (
    <>
      <section className="section" id="focus">
        <div className="wrap">
          <div className="sectionHead">
            <p className="eyebrow">Our core business</p>
            <h2>Agrochemical &amp; pharmaceutical intermediates</h2>
            <p>Two product lines built on fluorinated pyrimidine chemistry, supplied from kilograms to tons.</p>
          </div>
          <div className="grid lines">
            {BUSINESS_LINES.map((b) => (
              <article className={`card lineCard ${b.id}`} key={b.id}>
                <span className="lineIcon" aria-hidden="true">{b.icon}</span>
                <h3>{b.label}</h3>
                <p>{b.text}</p>
                <ul className="pointList">
                  {b.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <button className="btn primary small" type="button" onClick={() => openQuote(`${b.label}: `)}>
                  Request a quote →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="custom">
        <div className="wrap">
          <div className="sectionHead">
            <p className="eyebrow">Custom manufacturing</p>
            <h2>From kilograms to tons</h2>
            <p>Need an intermediate that is not in our catalog? Send us the structure or CAS number.</p>
          </div>

          <div className="grid">
            {SCALE_STEPS.map((s, i) => (
              <article className="card scaleCard" key={s.title}>
                <span className="scaleLabel">{s.label}</span>
                <div className="scaleBar">
                  <span style={{ "--w": `${((i + 1) / SCALE_STEPS.length) * 100}%` }} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>

          <div className="twoCol customGrid">
            <div>
              <h3>What we offer</h3>
              <ul className="pointList">
                {CUSTOM_SERVICES.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <h3>Please include in your inquiry</h3>
              <ul className="pointList">
                {CUSTOM_NEEDED.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>How custom projects work</h3>
              <ol className="numList">
                {CUSTOM_STEPS.map((s) => (
                  <li key={s.title}>
                    <strong>{s.title}</strong>
                    <br />
                    <span className="muted">{s.text}</span>
                  </li>
                ))}
              </ol>
              <button
                className="btn primary"
                type="button"
                onClick={() => openQuote("Custom manufacturing (kg to ton): ")}
              >
                Start a custom inquiry →
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}