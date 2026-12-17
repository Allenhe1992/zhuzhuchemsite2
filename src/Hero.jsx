import { useState } from "react";
import { PRODUCTS, STATS } from "./siteData.js";

const FEATURES = [
  { title: "Agrochemical & pharma", text: "Two intermediate lines built on fluorinated pyrimidine chemistry." },
  { title: "Kilograms to tons", text: "Catalog supply and custom manufacturing." },
  { title: "Free samples", text: "For qualified buyers. Freight is charged separately." },
  { title: "COA & SDS", text: "Available on request for every product." },
];

function jump(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero({ openQuote }) {
  const [q, setQ] = useState("");
  const show = PRODUCTS.find((p) => p.slug === "5-fluorouracil") || PRODUCTS[0];
  const stats = (STATS || []).filter((s) => s.show);

  const submit = (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("zc:search", { detail: q.trim() }));
    jump("catalog");
  };
  const quote = () => (openQuote ? openQuote("") : jump("quote"));

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="xHeroGrid">
          <div className="heroText">
            <p className="eyebrow">Agrochemical &amp; pharmaceutical intermediates</p>
            <h1>
              Fluorinated pyrimidine intermediates, <span>from kilograms to tons.</span>
            </h1>
            <p className="lead">
              Agrochemical and pharmaceutical intermediates from our catalog and by custom manufacturing.
              Search by name or CAS, request a quotation or a free sample. COA and SDS on request.
            </p>
            <form className="xSearch" role="search" onSubmit={submit}>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Product name, synonym or CAS, e.g. 51-21-8"
                aria-label="Search products"
              />
              <button className="btn primary" type="submit">Search</button>
            </form>
            <div className="actions">
              <button className="btn primary" type="button" onClick={quote}>Get a quote</button>
              <a className="btn outline" href="#custom" onClick={(e) => { e.preventDefault(); jump("custom"); }}>
                Custom manufacturing
              </a>
              <a className="btn outline" href="/products/index.html">Browse products</a>
            </div>
            <div className="heroBadges">
              <span>Agrochemical intermediates</span>
              <span>Pharmaceutical intermediates</span>
              <span>Custom manufacturing · kg to ton</span>
            </div>
          </div>

          {show && (
            <figure className="xMol">
              <img
                src={`/structures/${show.slug}.svg`}
                alt={`Chemical structure of ${show.name}`}
                width="320"
                height="240"
              />
              <figcaption>
                <strong>{show.name}</strong>
                {show.cas && <span className="cas"> CAS {show.cas}</span>}
                <br />
                <a href={`/products/${show.slug}/index.html`}>View product page →</a>
              </figcaption>
            </figure>
          )}
        </div>

        <div className="xFeatures">
          {FEATURES.map((f) => (
            <div key={f.title}>
              <strong>{f.title}</strong>
              <span className="muted">{f.text}</span>
            </div>
          ))}
        </div>

        {stats.length > 0 && (
          <div className="xStats">
            {stats.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <span className="muted">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}