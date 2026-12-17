import { useEffect, useState } from "react";
import { COMPANY } from "./siteData.js";

const FREIGHT_BANK = "I will pay freight by USD bank transfer after receiving the Proforma Invoice";
const FREIGHT_OWN = "I will use my own courier account (freight collect)";

export default function RequestForm({ kind, product }) {
  const isSample = kind === "sample";
  const [form, setForm] = useState({
    product: product || "",
    quantity: "",
    name: "",
    company: "",
    email: "",
    country: "",
    address: "",
    freight: FREIGHT_BANK,
    notes: "",
  });
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setForm((f) => ({ ...f, product: product || "" }));
    setDraft(null);
  }, [product]);

  const update = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  function submit(e) {
    e.preventDefault();
    const subject = (isSample ? "Sample request: " : "Quotation request: ") + form.product;

    const lines = [
      `Hello ${COMPANY.name},`,
      "",
      isSample ? "I would like to request a sample." : "I would like to request a quotation.",
      "",
      `Product / CAS: ${form.product}`,
      `Quantity: ${form.quantity}`,
      `Destination country: ${form.country}`,
    ];

    if (isSample) {
      lines.push(`Delivery address / postal code: ${form.address}`);
      lines.push(`Freight arrangement: ${form.freight}`);
    }

    lines.push(
      form.notes ? `Additional requirements: ${form.notes}` : "",
      "",
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`
    );

    if (isSample) {
      lines.push(
        "",
        "I understand that samples are free subject to availability and approval, that freight is charged separately, and that no payment is due until I receive a freight quote and Proforma Invoice."
      );
    }

    lines.push("", "Best regards,", form.name);

    const body = lines.join("\n");
    const mailto = COMPANY.email
      ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      : "";

    setDraft({ subject, body, mailto });
    setCopied(false);
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`Subject: ${draft.subject}\n\n${draft.body}`);
      setCopied(true);
    } catch (err) {
      setCopied(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="formGrid">
        <label>
          Product name or CAS
          <input required value={form.product} onChange={update("product")} placeholder="e.g. 5-Fluorouracil / CAS 51-21-8" />
        </label>
        <label>
          {isSample ? "Sample quantity" : "Estimated quantity"}
          <input required value={form.quantity} onChange={update("quantity")} placeholder={isSample ? "e.g. 50 g" : "e.g. 100 kg"} />
        </label>
        <label>
          Your name
          <input required value={form.name} onChange={update("name")} />
        </label>
        <label>
          Company
          <input required value={form.company} onChange={update("company")} />
        </label>
        <label>
          Your email
          <input required type="email" value={form.email} onChange={update("email")} />
        </label>
        <label>
          Destination country
          <input required value={form.country} onChange={update("country")} />
        </label>
        {isSample && (
          <label className="wide">
            Delivery address and postal code
            <input required value={form.address} onChange={update("address")} />
          </label>
        )}
        {isSample && (
          <label className="wide">
            Freight arrangement
            <select value={form.freight} onChange={update("freight")}>
              <option>{FREIGHT_BANK}</option>
              <option>{FREIGHT_OWN}</option>
            </select>
          </label>
        )}
        <label className="wide">
          {isSample ? "Intended use and notes" : "Purity, packaging and other requirements"}
          <textarea rows="3" value={form.notes} onChange={update("notes")} />
        </label>
      </div>

      <button className="btn dark" type="submit">Prepare email draft</button>

      {draft && (
        <div className="preview">
          <strong>Subject:</strong> {draft.subject}
          <pre>{draft.body}</pre>
          <div className="actions">
            {draft.mailto ? (
              <a className="btn dark" href={draft.mailto}>Open in email app</a>
            ) : (
              <span className="notice">
                Preview mode: the business email is not set yet. Copy the draft and send it manually.
              </span>
            )}
            <button className="btn ghost" type="button" onClick={copyDraft}>
              {copied ? "Copied" : "Copy draft"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}