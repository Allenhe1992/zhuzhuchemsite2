export const COMPANY = {
  name: "ZhuzhuChem",
  domain: "zhuzhuchem.com",
  email: "", // 开通后填写，例如 "sales@zhuzhuchem.com"；为空时为预览模式
  phone: "", // 可选；为空则不显示
  whatsapp: "", // 可选，仅数字，例如 "8613800000000"；为空则不显示
  address: "", // 可选，例如 "City, Province, China"
  hours: "", // 可选，例如 "Mon-Sat 8:30-18:00 (GMT+8)"
};

// 只有真实持有的证书才把 enabled 改为 true。
// 证书扫描件放到 public/certs/，并填写 image，例如 "/certs/iso9001.jpg"。
export const CERTIFICATES = [
  { id: "iso9001", title: "ISO 9001", text: "Quality management system", enabled: false, image: "" },
  { id: "iso14001", title: "ISO 14001", text: "Environmental management system", enabled: false, image: "" },
  { id: "iso45001", title: "ISO 45001", text: "Occupational health and safety", enabled: false, image: "" },
  { id: "reach", title: "REACH", text: "EU chemical registration (where applicable)", enabled: false, image: "" },
];

export const QUALITY_DOCS = [
  { title: "COA", text: "Certificate of Analysis for the supplied lot, available on request." },
  { title: "SDS / MSDS", text: "Safety data sheet for the product, available on request." },
  { title: "Specification", text: "Purity, appearance and packaging are confirmed in the quotation." },
  { title: "CDA / NDA", text: "Confidentiality agreement available for custom projects." },
];

export const GROUPS = [
  { id: "all", label: "All products", text: "" },
  { id: "chloro", label: "Chlorinated pyrimidines", text: "Fluorinated pyrimidine building blocks carrying reactive chlorine substituents." },
  { id: "amino", label: "Amino-substituted pyrimidines", text: "Fluorinated pyrimidines with amino groups, including flucytosine." },
  { id: "uracil", label: "Uracil derivatives", text: "Fluorinated uracil compounds such as 5-fluorouracil." },
];

export const PRODUCTS = [
  { slug: "4-6-dichloro-5-fluoropyrimidine", name: "4,6-Dichloro-5-fluoropyrimidine", zh: "4,6-二氯-5-氟嘧啶", cas: "213265-83-9", group: "chloro", aliases: [] },
  { slug: "flucytosine", name: "Flucytosine", zh: "5-氟胞嘧啶", cas: "2022-85-7", group: "amino", aliases: ["5-Fluorocytosine", "4-Amino-5-fluoropyrimidin-2-ol", "2-羟基-4-氨基-5-氟嘧啶", "5-FC"] },
  { slug: "5-fluorouracil", name: "5-Fluorouracil", zh: "5-氟尿嘧啶", cas: "51-21-8", group: "uracil", aliases: ["Fluorouracil", "2,4-Dihydroxy-5-fluoropyrimidine", "2,4-二羟基-5-氟嘧啶", "5-FU"] },
  { slug: "2-chloro-5-fluoropyrimidine", name: "2-Chloro-5-fluoropyrimidine", zh: "2-氯-5-氟嘧啶", cas: "62802-42-0", group: "chloro", aliases: [] },
  { slug: "4-amino-5-fluoro-2-methoxypyrimidine", name: "4-Amino-5-fluoro-2-methoxypyrimidine", zh: "2-甲氧基-4-氨基-5-氟嘧啶", cas: "1993-63-1", group: "amino", aliases: ["2-Methoxy-5-fluoro-4-aminopyrimidine", "2-Methoxy-4-amino-5-fluoropyrimidine", "2-甲氧基-4-胺基-5-氟嘧啶"] },
];

// show 为 true 才显示。年限、产品数、出口国家数请确认真实后再打开。
export const STATS = [
  { value: String(PRODUCTS.length), label: "Compounds listed with structures", show: true },
  { value: "Free", label: "Samples, freight charged separately", show: true },
  { value: "24 h", label: "Target reply time for inquiries", show: true },
  { value: "10+", label: "Years of experience", show: false },
  { value: "300+", label: "Products available", show: false },
  { value: "40+", label: "Export countries", show: false },
];

export const ADVANTAGES = [
  { icon: "01", title: "Clear product identity", text: "Every compound has its own page with English name, Chinese name, CAS number, synonyms and a 2D structure." },
  { icon: "02", title: "Free samples, clear process", text: "Samples are free subject to availability and approval. Freight is quoted and confirmed before any payment." },
  { icon: "03", title: "Documents on request", text: "COA and SDS are available on request. Purity and packaging are confirmed in the quotation." },
  { icon: "04", title: "Focused range", text: "We concentrate on fluorinated pyrimidines for agrochemical and pharmaceutical synthesis." },
  { icon: "05", title: "Not on the list? Ask us", text: "Send the product name or CAS number. We check whether we can supply it or support a custom project." },
  { icon: "06", title: "Safe payment practice", text: "Bank details are only given on an official Proforma Invoice from our company email. No payment is taken on this website." },
];

export const SAMPLE_STEPS = [
  "Send your sample request with product, quantity and destination.",
  "We check availability, shipping rules and the freight cost.",
  "We email a Proforma Invoice: sample USD 0.00, freight charged separately.",
  "After freight is confirmed, we arrange shipment.",
];

export const ORDER_STEPS = [
  { title: "Inquiry", text: "Send the product name or CAS number and your requirements." },
  { title: "Quotation", text: "We reply with price, purity, packaging and lead time." },
  { title: "Sample", text: "Request a free sample. Freight is charged separately." },
  { title: "Confirmation", text: "Confirm specifications and documents such as COA and SDS." },
  { title: "Proforma Invoice", text: "We issue a PI from our company email. Pay by USD bank transfer." },
  { title: "Shipment", text: "We ship after payment and send tracking details by email." },
];

export const FAQS = [
  { q: "Do you really provide free samples?", a: "Yes. The sample itself is free, subject to availability and approval. Freight is charged separately, or you can use your own courier account (freight collect) if the courier accepts the goods." },
  { q: "What information should I send for a quotation?", a: "Product name or CAS number, estimated quantity, required purity, packaging, destination country and your company details." },
  { q: "Which documents can you provide?", a: "COA and SDS are available on request. Other documents depend on the product and destination." },
  { q: "How do I pay?", a: "We send a Proforma Invoice with bank details for USD bank transfer. We never change bank details by email. Only trust payment information sent from our company email domain." },
  { q: "Can you supply a compound that is not listed?", a: "Possibly. Send the name or CAS number and we will check availability or the feasibility of a custom project." },
  { q: "Can all products be shipped to my country?", a: "Shipping depends on the product, destination regulations and courier acceptance. We check this before confirming any sample or order." },
];