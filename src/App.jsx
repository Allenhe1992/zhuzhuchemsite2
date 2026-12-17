import { useEffect, useMemo, useState } from "react";
import "./zc.css";
import "./motion.css";
import useMotion from "./useMotion.js";
import Header from "./Header.jsx";
import Hero from "./Hero.jsx";
import Focus from "./Focus.jsx";
import Catalog from "./Catalog.jsx";
import Bottom from "./Bottom.jsx";
import { COMPANY, PRODUCTS } from "./siteData.js";
import { norm, searchText, scrollToId } from "./helpers.js";

export default function App() {
  const [query, setQuery] = useState("");
  const [heroQuery, setHeroQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [quoteProduct, setQuoteProduct] = useState("");
  const [sampleProduct, setSampleProduct] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotion();

  useEffect(() => {
    document.title = `${COMPANY.name} | Agrochemical & Pharmaceutical Intermediates, Custom Manufacturing kg to ton`;
    document.documentElement.lang = "en";

    const params = new URLSearchParams(window.location.search);
    const product = params.get("product") || "";
    const hash = window.location.hash;

    if (product && hash === "#quote") setQuoteProduct(product);
    if (product && hash === "#samples") setSampleProduct(product);
    if (hash) setTimeout(() => scrollToId(hash.slice(1)), 150);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const results = useMemo(() => {
    const tokens = query.trim().split(/\s+/).map(norm).filter(Boolean);
    return PRODUCTS.filter(
      (p) =>
        (group === "all" || p.group === group) &&
        tokens.every((t) => searchText(p).includes(t))
    );
  }, [query, group]);

  function go(id) {
    setMenuOpen(false);
    scrollToId(id);
  }

  function openQuote(text) {
    setQuoteProduct(text);
    go("quote");
  }

  function openSample(text) {
    setSampleProduct(text);
    go("samples");
  }

  function browseGroup(id) {
    setGroup(id);
    setQuery("");
    go("catalog");
  }

  function heroSearch(e) {
    e.preventDefault();
    setQuery(heroQuery);
    setGroup("all");
    setTimeout(() => scrollToId("catalog"), 50);
  }

  return (
    <div className="zc">
      <div className="scrollBar" aria-hidden="true" />
      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        openQuote={openQuote}
        openSample={openSample}
      />
      <Hero
        heroQuery={heroQuery}
        setHeroQuery={setHeroQuery}
        onSearch={heroSearch}
        openQuote={openQuote}
      />
      <Focus openQuote={openQuote} />
      <Catalog
        query={query}
        setQuery={setQuery}
        group={group}
        setGroup={setGroup}
        results={results}
        browseGroup={browseGroup}
        openQuote={openQuote}
        openSample={openSample}
      />
      <Bottom
        quoteProduct={quoteProduct}
        sampleProduct={sampleProduct}
        openQuote={openQuote}
        openSample={openSample}
      />

      {COMPANY.whatsapp && (
        <a
          className="floatWa"
          href={`https://wa.me/${COMPANY.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          WA
        </a>
      )}

      {showTop && (
        <button
          className="toTop"
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      )}
    </div>
  );
}