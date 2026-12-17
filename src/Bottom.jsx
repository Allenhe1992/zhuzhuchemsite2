import RequestForm from "./RequestForm.jsx";
import {
  COMPANY, CERTIFICATES, QUALITY_DOCS, PRODUCTS, SAMPLE_STEPS, ORDER_STEPS, FAQS,
} from "./siteData.js";

const QUOTE_TIPS = [
  "Product name or CAS number",
  "Estimated quantity and packaging",
  "Required purity or specification",
  "Destination country",
];

export default function Bottom({ quoteProduct, sampleProduct, openQuote, openSample }) {
  const certs = CERTIFICATES.filter((c) => c.enabled);
  const hasContact = COMPANY.email || COMPANY.phone || COMPANY.whatsapp || COMPANY.address;

  return (
    <>
      <section className="section alt" id="quote">
        <div className="wrap twoCol">
          <div>
            <p className="eyebrow">Quotation</p>
            <h2>Tell us what you need</h2>
            <p className="muted">We reply by email with price, purity, packaging and lead time.</p>
            <ul className="checkList">
              {QUOTE_TIPS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <RequestForm kind="quote" product={quoteProduct} />
        </div>
      </section>

      <section className="section" id="samples">
        <div className="wrap twoCol">
          <div>
            <p className="eyebrow">Free sample program</p>
            <h2>Request a free sample</h2>
            <p className="muted">
              Samples are free, subject to availability and approval. Freight is charged separately.
              No payment is taken on this website.
            </p>
            <ol className="sampleSteps">
              {SAMPLE_STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <div className="alert">
              <strong>Security notice:</strong> we never change bank details by email. Only trust
              payment information sent from our company email domain ({COMPANY.domain}).
            </div>
          </div>
          <RequestForm kind="sample" product={sampleProduct} />
        </div>
      </section>

      <section className="section alt" id="quality">
        <div className="wrap">
          <div className="sectionHead">
            <p className="eyebrow">Quality &amp; compliance</p>
            <h2>Quality, certifications and documents</h2>
          </div>

          {certs.length > 0 && (
            <>
              <h3 className="subhead">Certifications</h3>
              <div className="grid">
                {certs.map((c) => (
                  <article className="card cert" key={c.id}>
                    {c.image && <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />}
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </article>
                ))}
              </div>
            </>
          )}

          <h3 className="subhead">Documents</h3>
          <div className="grid">
            {QUALITY_DOCS.map((d) => (
              <article className="card" key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section darkBand" id="process">
        <div className="wrap">
          <div className="sectionHead">
            <p className="eyebrow">How to order</p>
            <h2>From inquiry to shipment</h2>
            <p>A clear, email-based process with no payment before confirmation.</p>
          </div>
          <div className="grid">
            {ORDER_STEPS.map((s, i) => (
              <article className="card" key={s.title}>
                <span className="stepNo">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap">
          <div className="sectionHead">
            <p className="eyebrow">FAQ</p>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faqList">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap ctaInner">
          <div>
            <h2>Ready to source?</h2>
            <p>Send us the product name or CAS number. We reply by email.</p>
          </div>
          <div className="actions">
            <button className="btn white" type="button" onClick={() => openQuote("")}>
              Get a quote
            </button>
            <button className="btn lineWhite" type="button" onClick={() => openSample("")}>
              Request a sample
            </button>
          </div>
        </div>
      </section>

      <footer className="foot" id="contact">
        <div className="wrap">
          <div className="footGrid">
            <div>
              <h4>{COMPANY.name}</h4>
              <p className="muted">
                Fluorinated pyrimidine intermediates for agrochemical and pharmaceutical synthesis.
              </p>
            </div>
            <div>
              <h4>Products</h4>
              <ul>
                {PRODUCTS.map((p) => (
                  <li key={p.slug}>
                    <a href={`/products/${p.slug}/index.html`}>{p.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#why">Why us</a></li>
                <li><a href="#quality">Quality</a></li>
                <li><a href="#process">How to order</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="/products/index.html">Product directory</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              {hasContact ? (
                <ul>
                  {COMPANY.email && <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>}
                  {COMPANY.phone && <li>{COMPANY.phone}</li>}
                  {COMPANY.whatsapp && (
                    <li>
                      <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer">
                        WhatsApp
                      </a>
                    </li>
                  )}
                  {COMPANY.address && <li>{COMPANY.address}</li>}
                  {COMPANY.hours && <li>{COMPANY.hours}</li>}
                </ul>
              ) : (
                <ul>
                  <li><a href="#quote">Use the quote form</a></li>
                  <li><a href="#samples">Use the sample form</a></li>
                </ul>
              )}
            </div>
          </div>
          <div className="footBottom">
            © {new Date().getFullYear()} {COMPANY.name} · {COMPANY.domain}. Product information is
            for identification purposes. Specifications are confirmed in the quotation and the
            official documents supplied with the product.
          </div>
        </div>
      </footer>
    </>
  );
}