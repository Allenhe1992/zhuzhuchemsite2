export function norm(value) {
  return String(value).toLowerCase().replace(/[\s\-–—_.,;:()（），、\/]/g, "");
}

export function searchText(p) {
  return norm([p.name, p.zh, p.cas, ...p.aliases].join(" "));
}

export function productLabel(p) {
  return p.cas ? `${p.name} / CAS ${p.cas}` : p.name;
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}