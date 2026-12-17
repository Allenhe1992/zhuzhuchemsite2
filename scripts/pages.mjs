import { GROUPS, PRODUCTS, ORDER_STEPS } from "../src/siteData.js";
import { BRAND, esc, isZh, groupLabel, inquiry, card, layout } from "./html.mjs";

export function productPage(p, svgs) {
  const group = groupLabel(p.group);
  const aliases = p.aliases || [];
  const en = aliases.filter((a) => !isZh(a));
  const zh = [p.zh, ...aliases.filter(isZh)].filter(Boolean);
  const casPart = p.cas ? ` (CAS ${p.cas})` : "";
  const aka = en.length ? `, also known as ${en.slice(0, 2).join(", ")}` : "";

  const rows = [
    ["Product name", p.name],
    ["CAS number", p.cas],
    ["Chinese name", zh.join("; ")],
    ["Synonyms", en.join("; ")],
    ["Product group", group],
    ["Supply scale", "Kilogram to ton quantities"],
    ["Purity", "Confirmed in the quotation"],
    ["Packaging", "Confirmed in the quotation"],
    ["Documents", "COA and SDS on request"],
  ].filter(([, v]) => v);

  const related = [
    ...PRODUCTS.filter((x) => x.slug !== p.slug && x.group === p.group),
    ...PRODUCTS.filter((x) => x.slug !== p.slug && x.group !== p.group),
  ].slice(0, 3);

  const image = svgs[p.slug]
    ? `<img src="/structures/${p.slug}.svg" alt="Chemical structure of ${esc(p.name)}" width="320" height="240">`
    : `<div class="placeholder">Structure image coming soon</div>`;

  const steps = (ORDER_STEPS || [])
    .map((s) => `<li><strong>${esc(s.title)}:</strong> ${esc(s.text)}</li>`)
    .join("");

  const body = `
<nav class="wrap crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/products/index.html">Products</a> / <span>${esc(p.name)}</span></nav>
<section class="hero"><div class="wrap heroGrid">
<div class="heroText">
<p class="eyebrow">${esc(group)}</p>
<h1>${esc(p.name)}</h1>
<p class="pills">${p.cas ? `<span class="cas">CAS ${esc(p.cas)}</span>` : ""}<span class="muted">${esc(p.zh)}</span></p>
<p class="lead">${esc(p.name + casPart)} is listed in our ${esc(group.toLowerCase())} range. Supplied from kilogram to ton quantities. Purity, packaging and lead time are confirmed in the quotation. COA and SDS are available on request.</p>
<div class="actions"><a class="btn primary" href="${esc(inquiry(p, "quote"))}">Request a quote</a><a class="btn outline" href="${esc(inquiry(p, "samples"))}">Request a free sample</a></div>
</div>
<figure class="molCard">${image}<figcaption class="muted">2D structure for identification</figcaption></figure>
</div></section>
<section class="section alt"><div class="wrap twoCol">
<div>
<p class="eyebrow">Specifications</p>
<h2>Product identification</h2>
<table class="spec"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
<p class="note">The structure and identifiers are provided for identification. Please confirm them against the specification supplied with the quotation.</p>
</div>
<aside class="card side">
<h3>How to order</h3>
<ol class="steps">${steps}</ol>
<a class="btn primary" href="${esc(inquiry(p, "quote"))}">Request a quote</a>
</aside>
</div></section>
<section class="section"><div class="wrap">
<p class="eyebrow">Custom manufacturing</p>
<h2>Need a different intermediate or a larger quantity?</h2>
<p class="lead">We also manufacture agrochemical and pharmaceutical intermediates to order, from kilograms to tons. Send us the structure or CAS number, quantity and specification.</p>
<div class="actions"><a class="btn primary" href="/#custom">Custom manufacturing</a></div>
</div></section>
<section class="section alt"><div class="wrap">
<p class="eyebrow">Related products</p>
<h2>You may also be looking for</h2>
<div class="grid">${related.map((x) => card(x, Boolean(svgs[x.slug]))).join("")}</div>
</div></section>`;

  return layout({
    title: `${p.name}${p.cas ? `, CAS ${p.cas}` : ""} | ${BRAND}`,
    description: `${p.name}${casPart}${aka}. ${group} from ${BRAND}, supplied from kilograms to tons. Request a quotation or a free sample.`,
    path: `/products/${p.slug}/`,
    body,
  });
}

export function catalogPage(svgs) {
  const groups = GROUPS.filter((g) => g.id !== "all" && PRODUCTS.some((p) => p.group === g.id));
  const sections = groups
    .map(
      (g) => `<h2 class="groupHead" id="${g.id}">${esc(g.label)}</h2>
<div class="grid">${PRODUCTS.filter((p) => p.group === g.id).map((p) => card(p, Boolean(svgs[p.slug]))).join("")}</div>`
    )
    .join("\n");

  const body = `
<section class="hero"><div class="wrap"><div class="heroText">
<p class="eyebrow">Product directory · Fluorinated pyrimidines</p>
<h1>Agrochemical &amp; pharmaceutical intermediates</h1>
<p class="lead">${PRODUCTS.length} compounds with CAS numbers, synonyms and 2D structures. Supplied from kilograms to tons. Purity and packaging are confirmed in the quotation.</p>
<div class="actions">${groups.map((g) => `<a class="btn outline small" href="#${g.id}">${esc(g.label)}</a>`).join("")}<a class="btn primary small" href="/#custom">Custom manufacturing</a></div>
</div></div></section>
<section class="section alt"><div class="wrap">
${sections}
</div></section>`;

  return layout({
    title: `Agrochemical & pharmaceutical intermediates | ${BRAND}`,
    description: `Fluorinated pyrimidine intermediates for agrochemical and pharmaceutical synthesis from ${BRAND}. CAS numbers, synonyms and 2D structures. Kilogram to ton supply and custom manufacturing.`,
    path: "/products/",
    body,
  });
}