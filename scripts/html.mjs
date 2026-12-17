import { COMPANY, GROUPS, PRODUCTS } from "../src/siteData.js";

export const SITE = `https://${COMPANY.domain}`;
export const BRAND = COMPANY.name;

// 下面的 &amp; &lt; 等是故意写的 HTML 转义，不要改
const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
export const isZh = (s) => /[\u4e00-\u9fff]/.test(s);
export const groupLabel = (id) => (GROUPS.find((g) => g.id === id) || {}).label || "";
export const productUrl = (p) => `/products/${p.slug}/index.html`;
export const productLabel = (p) => (p.cas ? `${p.name} / CAS ${p.cas}` : p.name);
export const inquiry = (p, hash) => `/?product=${encodeURIComponent(productLabel(p))}#${hash}`;

export function card(p, hasImg) {
  const img = hasImg
    ? `<img src="/structures/${p.slug}.svg" alt="Chemical structure of ${esc(p.name)}" width="320" height="240" loading="lazy">`
    : "";
  const cas = p.cas ? `<span class="cas">CAS ${esc(p.cas)}</span>` : "";
  return `<article class="card product">${img}
<h3><a href="${productUrl(p)}">${esc(p.name)}</a></h3>${cas}
<p class="muted">${esc(p.zh)}</p>
<a class="more" href="${productUrl(p)}">View details →</a>
</article>`;
}

function header() {
  return `<div class="announce">Free samples for qualified buyers · Custom manufacturing from kg to ton <a href="/#samples">Request a sample →</a></div>
<header class="top"><div class="wrap topInner">
<a class="brand" href="/"><span class="logo">Z</span>${esc(BRAND)}</a>
<nav class="nav"><a href="/">Home</a><a href="/products/index.html">Products</a><a href="/#custom">Custom manufacturing</a><a href="/#quality">Quality</a><a href="/#faq">FAQ</a><a class="btn primary small" href="/#quote">Get a quote</a></nav>
</div></header>`;
}

function footer() {
  const links = PRODUCTS.map((p) => `<li><a href="${productUrl(p)}">${esc(p.name)}</a></li>`).join("");
  const email = COMPANY.email
    ? `<li><a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a></li>`
    : "";
  return `<section class="cta"><div class="wrap ctaInner">
<div><h2>Ready to source?</h2><p>Send us the product name or CAS number, from kilograms to tons. We reply by email.</p></div>
<div class="actions"><a class="btn white" href="/#quote">Get a quote</a><a class="btn lineWhite" href="/#samples">Request a sample</a></div>
</div></section>
<footer class="foot"><div class="wrap">
<div class="footGrid">
<div><h4>${esc(BRAND)}</h4><p class="muted">Agrochemical and pharmaceutical intermediates. Catalog products and custom manufacturing from kilograms to tons.</p></div>
<div><h4>Products</h4><ul>${links}</ul></div>
<div><h4>Company</h4><ul><li><a href="/#custom">Custom manufacturing</a></li><li><a href="/#why">Why us</a></li><li><a href="/#quality">Quality</a></li><li><a href="/#faq">FAQ</a></li>${email}</ul></div>
</div>
<div class="footBottom">© ${new Date().getFullYear()} ${esc(BRAND)} · ${esc(COMPANY.domain)}. Product information is for identification purposes. Specifications are confirmed in the quotation.</div>
</div></footer>`;
}

export function layout({ title, description, path, body }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<link rel="stylesheet" href="/products/catalog.css">
<style>.announce{background:#1d1f20;color:#e5e7eb;font-size:14px;text-align:center;padding:9px 16px}.announce a{color:#ffb36b;font-weight:700;margin-left:6px;text-decoration:none}</style>
</head>
<body>
${header()}
<main>${body}</main>
${footer()}
</body>
</html>
`;
}