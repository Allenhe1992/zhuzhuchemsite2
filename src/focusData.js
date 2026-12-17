// 农药 / 医药两条主线 + 定制加工的文案。只写公司真实具备的能力。
export const BUSINESS_LINES = [
  {
    id: "agro",
    icon: "🌱",
    label: "Agrochemical intermediates",
    text: "Fluorinated pyrimidine building blocks for the synthesis of crop protection active ingredients.",
    points: [
      "Supplied by CAS number and agreed specification",
      "Kilogram to ton quantities",
      "COA and SDS on request",
    ],
  },
  {
    id: "pharma",
    icon: "💊",
    label: "Pharmaceutical intermediates",
    text: "Fluorinated pyrimidine intermediates for pharmaceutical research and API synthesis.",
    points: [
      "Specification agreed before production",
      "Kilogram to ton quantities",
      "COA and SDS on request",
    ],
  },
];

export const SCALE_STEPS = [
  { label: "kg", title: "Kilogram batches", text: "For evaluation, process development and first orders." },
  { label: "Scale-up", title: "Scale-up", text: "The agreed process and specification are transferred to larger batches." },
  { label: "Tons", title: "Ton-scale supply", text: "Repeat batches for your commercial production." },
];

export const CUSTOM_SERVICES = [
  "Custom manufacturing based on your structure or CAS number",
  "Batch sizes from kilograms to tons",
  "Purity, impurity limits and packaging agreed in advance",
  "COA with every batch, SDS on request",
];

export const CUSTOM_NEEDED = [
  "Structure, product name or CAS number",
  "Required quantity and expected annual volume",
  "Purity or specification",
  "Destination country and target timeline",
];

export const CUSTOM_STEPS = [
  { title: "Send your inquiry", text: "Structure or CAS, quantity and specification." },
  { title: "Feasibility & quotation", text: "We check the route and reply with price and lead time." },
  { title: "Sample or trial batch", text: "You confirm quality against the agreed specification." },
  { title: "Bulk production", text: "Kilogram to ton batches, packed and shipped to your destination." },
];

// 可选：产品用途标签。按实际销售用途填写，不确定就不填。
// 例："5-fluorouracil": ["pharma"]，或 ["agro", "pharma"]
export const PRODUCT_USES = {};