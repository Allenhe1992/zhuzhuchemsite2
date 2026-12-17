// 嘧啶环编号：N1、C2、N3、C4、C5、C6（N 固定在 1 位和 3 位）
// doubles：环内双键；nh：带 H 的环氮；subs：取代基（double: true 表示 C=O）
export const STRUCTURES = {
  "4-6-dichloro-5-fluoropyrimidine": {
    cas: "213265-83-9",
    doubles: [[1, 2], [3, 4], [5, 6]],
    subs: [{ at: 4, label: "Cl" }, { at: 5, label: "F" }, { at: 6, label: "Cl" }],
  },
  "2-chloro-5-fluoropyrimidine": {
    cas: "62802-42-0",
    doubles: [[1, 2], [3, 4], [5, 6]],
    subs: [{ at: 2, label: "Cl" }, { at: 5, label: "F" }],
  },
  "4-amino-5-fluoro-2-methoxypyrimidine": {
    cas: "1993-63-1",
    doubles: [[1, 2], [3, 4], [5, 6]],
    subs: [{ at: 2, label: "OCH3" }, { at: 4, label: "NH2" }, { at: 5, label: "F" }],
  },
  flucytosine: {
    cas: "2022-85-7",
    doubles: [[3, 4], [5, 6]],
    nh: [1],
    subs: [{ at: 2, label: "O", double: true }, { at: 4, label: "NH2" }, { at: 5, label: "F" }],
  },
  "5-fluorouracil": {
    cas: "51-21-8",
    doubles: [[5, 6]],
    nh: [1, 3],
    subs: [{ at: 2, label: "O", double: true }, { at: 4, label: "O", double: true }, { at: 5, label: "F" }],
  },
};

const CX = 160;
const CY = 118;
const R = 46;
const ANGLE = { 1: 150, 2: 90, 3: 30, 4: -30, 5: -90, 6: -150 };
const N_POS = [1, 3];
const INK = "#1d1f20";
const N_COLOR = "#2b5fc4";

function point(n, d = R) {
  const a = (ANGLE[n] * Math.PI) / 180;
  return [CX + d * Math.cos(a), CY + d * Math.sin(a)];
}

function unit(n) {
  const a = (ANGLE[n] * Math.PI) / 180;
  return [Math.cos(a), Math.sin(a)];
}

function lerp(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

const f = (v) => v.toFixed(1);

function line(a, b) {
  return `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`;
}

function colorOf(label) {
  if (label.startsWith("Cl") || label.startsWith("F")) return "#1e8e3e";
  if (label.startsWith("N")) return N_COLOR;
  if (label.startsWith("O")) return "#c0392b";
  return INK;
}

function text(x, y, label, anchor = "middle", size = 18, fill = colorOf(label)) {
  const body = label.replace(/(\d+)/g, '<tspan font-size="13" dy="5">$1</tspan>');
  return `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="central" font-size="${size}" fill="${fill}">${body}</text>`;
}

const toKey = (v) => String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function structureSvg(slug, name, cas = "") {
  const s =
    STRUCTURES[slug] ||
    (cas && Object.values(STRUCTURES).find((x) => x.cas === String(cas).trim())) ||
    STRUCTURES[toKey(name)];
  if (!s) return null;

  const isDouble = (i, j) =>
    s.doubles.some(([a, b]) => (a === i && b === j) || (a === j && b === i));
  const bonds = [];
  const labels = [];

  for (let i = 1; i <= 6; i++) {
    const j = i === 6 ? 1 : i + 1;
    const ti = N_POS.includes(i) ? 0.22 : 0;
    const tj = N_POS.includes(j) ? 0.22 : 0;
    const a = point(i);
    const b = point(j);
    bonds.push(line(lerp(a, b, ti), lerp(b, a, tj)));
    if (isDouble(i, j)) {
      const ia = point(i, R * 0.8);
      const ib = point(j, R * 0.8);
      bonds.push(line(lerp(ia, ib, 0.14 + ti * 0.5), lerp(ib, ia, 0.14 + tj * 0.5)));
    }
  }

  for (const n of N_POS) {
    const [x, y] = point(n);
    labels.push(text(x, y, "N"));
  }

  for (const n of s.nh || []) {
    const [x, y] = point(n, R + 17);
    labels.push(text(x, y, "H", "middle", 16, N_COLOR));
  }

  for (const sub of s.subs) {
    const [ux, uy] = unit(sub.at);
    const a = point(sub.at);
    const b = point(sub.at, R + 30);
    if (sub.double) {
      const px = -uy * 3.2;
      const py = ux * 3.2;
      bonds.push(line([a[0] + px, a[1] + py], [b[0] + px, b[1] + py]));
      bonds.push(line([a[0] - px, a[1] - py], [b[0] - px, b[1] - py]));
    } else {
      bonds.push(line(a, b));
    }
    const [x, y] = point(sub.at, R + 42);
    if (sub.label.length <= 2) labels.push(text(x, y, sub.label));
    else if (ux < -0.3) labels.push(text(x + 8, y, sub.label, "end"));
    else labels.push(text(x - 8, y, sub.label, "start"));
  }

  const safeName = String(name).replace(/[&<>"]/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="Chemical structure of ${safeName}">
<rect width="320" height="240" fill="#ffffff"/>
<g stroke="${INK}" stroke-width="2" stroke-linecap="round" fill="none">${bonds.join("")}</g>
<g font-family="Arial, Helvetica, sans-serif">${labels.join("")}</g>
</svg>
`;
}