import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PRODUCTS } from "../src/siteData.js";
import { structureSvg } from "./structures.mjs";
import { SITE } from "./html.mjs";
import { productPage, catalogPage } from "./pages.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public");

function save(rel, content) {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, "utf8");
}

const svgs = {};
for (const p of PRODUCTS) svgs[p.slug] = structureSvg(p.slug, p.name, p.cas);

// 清理旧的生成文件，避免改名后残留
rmSync(join(OUT, "products"), { recursive: true, force: true });
rmSync(join(OUT, "structures"), { recursive: true, force: true });

const missing = [];
for (const p of PRODUCTS) {
  if (svgs[p.slug]) save(`structures/${p.slug}.svg`, svgs[p.slug]);
  else missing.push(p.name);
  save(`products/${p.slug}/index.html`, productPage(p, svgs));
}
save("products/index.html", catalogPage(svgs));
copyFileSync(join(ROOT, "scripts", "catalog.css"), join(OUT, "products", "catalog.css"));

const paths = ["/", "/products/", ...PRODUCTS.map((p) => `/products/${p.slug}/`)];
const urls = paths.map((item) => `  <url><loc>${SITE}${item}</loc></url>`).join("\n");
save(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
save("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Done: ${PRODUCTS.length} product pages are ready in public/products/`);
if (missing.length) console.log(`No structure defined yet for: ${missing.join(", ")}`);