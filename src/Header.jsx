import { useState } from "react";
import "./extra.css";
import { COMPANY } from "./siteData.js";

const NAV = [
  { href: "#focus", label: "Intermediates" },
  { href: "#custom", label: "Custom manufacturing" },
  { href: "#catalog", label: "Catalog" },
  { href: "#quality", label: "Quality" },
  { href: "#faq", label: "FAQ" },
];

function jump(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Header({ openQuote, openSample }) {
  const [open, setOpen] = useState(false);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    jump(href.slice(1));
  };
  const quote = (e) => {
    if (e) e.preventDefault();
    setOpen(false);
    if (openQuote) openQuote("");
    else jump("quote");
  };
  const sample = (e) => {
    if (e) e.preventDefault();
    setOpen(false);
    if (openSample) openSample("");
    else jump("samples");
  };

  return (
    <>
      <div className="announce">
        Free samples for qualified buyers · Custom manufacturing from kg to ton
        <a href="#samples" onClick={sample}>Request a sample →</a>
      </div>
      <header className="top hdr">
        <div className="wrap hdrInner">
          <a className="brand" href="/">
            <span className="logo">Z</span>
            {COMPANY.name}
          </a>
          <nav className={`hdrNav${open ? " open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)}>
                {n.label}
              </a>
            ))}
            <a href="/products/index.html">Product directory</a>
          </nav>
          <div className="hdrBtns">
            <button className="btn outline small" type="button" onClick={sample}>
              Request a sample
            </button>
            <button className="btn primary small" type="button" onClick={quote}>
              Get a quote
            </button>
            <button
              className="burger"
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>
    </>
  );
}