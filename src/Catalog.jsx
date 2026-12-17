import { useEffect, useMemo, useState } from "react";
import { GROUPS, PRODUCTS, ADVANTAGES } from "./siteData.js";
import { PRODUCT_USES } from "./focusData.js";

const norm = (v) =>
  String(v ?? "").normalize("NFKC").toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, "");

const fieldsOf = (p) => [p.name, p.cas, p.zh, ...(p.aliases || [])].map(norm).filter(Boolean);

function matches(p, query) {
  const fields = fieldsOf(p);
  const whole = norm(query);
  if (!whole) return true;
  if (fields.some((f) => f.includes(whole))) return true;
  const tokens = query.split(/[\s,;，；]+/).map(norm).filter(Boolean);
  return tokens.length > 0 && tokens.every((t) => fields.some((f) => f.includes(t)));
}

const label = (p) => (p.cas ? `${p.name} / CAS ${p.cas}` : p.name);

function jump(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Catalog({ openQuote, openSample }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");

  useEffect(() => {
    const onSearch = (e) => {
      setQuery(e.detail || "");
      setGroup("all");
    };
    window.addEventListener("zc:search", onSearch);
    return () => window.removeEventListener("zc:search", onSearch);
  }, []);

  const chips = GROUPS.some((g) => g.id === "all")
    ? GROUPS
    : [{ id: "all", label: "All" }, ...GROUPS];

  const list = useMemo(
    () => PRODUCTS.filter((p) => (group === "all" || p.group === group) && matches(p, query)),
    [query, group]
  );

  const quote = (text) => (openQuote ? openQuote(text) : jump("quote"));
  const sample = (text) => (openSample ? openSample(text) : jump("samples"));

  return (
    <>
      <section className="section" id="catalog">
        <div className="wrap">
          <div className="sectionHead">
            <p className="eyebrow">Product catalog</p>
            <h2>Search by name or CAS number</h2>
            <p>English name, Chinese name, synonym or CAS. Each product has its own page with a 2D structure.</p>
          </div>

          <form className="xSearch" role="search" onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. 5-Fluorouracil, 51-21-8, 5-FU"
              aria-label="Search products"
            />
            {query && (
              <button className="btn outline small" type="button" onClick={() => setQuery("")}>
                Clear
              </button>
            )}
          </form>

          <div className="chips">
            {chips.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`chip${group === g.id ? " on" : ""}`}
                aria-pressed={group === g.id}
                onClick={() => setGroup(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>

          <p className="muted">
            {list.length} of {PRODUCTS.length} products
          </p>

          {list.length > 0 ? (
            <div className="grid">
              {list.map((p) => {
                const uses = PRODUCT_USES[p.slug] || [];
                const url = `/products/${p.slug}/index.html`;
                return (
                  <article className="card pCard" key={p.slug}>
                    <a href={url}>
                      <img
                        src={`/structures/${p.slug}.svg`}
                        alt={`Chemical structure of ${p.name}`}
                        width="320"
                        height="240"
                        loading="lazy"
                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                      />
                    </a>
                    <h3><a href={url}>{p.name}</a></h3>
                    {p.cas && <span className="cas">CAS {p.cas}</span>}
                    <p className="muted" lang="zh">{p.zh}</p>
                    {uses.length > 0 && (
                      <div className="useTags">
                        {uses.map((u) => (
                          <span key={u} className={`useTag ${u}`}>
                            {u === "agro" ? "Agrochemical" : "Pharmaceutical"}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="pActions">
                      <button className="btn primary small" type="button" onClick={() => quote(label(p))}>
                        Request a quote →
                      </button>
                      <button className="btn outline small" type="button" onClick={() => sample(label(p))}>
                        Request a sample →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="card empty">
              <h3>No match in our catalog</h3>
              <p>We also manufacture to order, from kilograms to tons. Send us the product name or CAS number.</p>
              <button
                className="btn primary"
                type="button"
                onClick={() => quote(`Custom manufacturing (kg to ton): ${query}`)}
              >
                Send a custom inquiry →
              </button>
            </div>
          )}
        </div>
      </section>

      {(ADVANTAGES || []).length > 0 && (
        <section className="section alt" id="why">
          <div className="wrap">
            <div className="sectionHead">
              <p className="eyebrow">Why us</p>
              <h2>Why buyers work with us</h2>
            </div>
            <div className="grid">
              {ADVANTAGES.map((a) => (
                <article className="card" key={a.title}>
                  {a.icon && <span className="lineIcon" aria-hidden="true">{a.icon}</span>}
                  <h3>{a.title}</h3>
                  <p>{a.text || a.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}