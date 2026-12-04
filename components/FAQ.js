"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs, PHONE, WA } from "@/lib/data";
import { Phone, WaIcon } from "./ui";

export default function FAQ() {
  const [o, setO] = useState(null);
  return (
    <section className="faq"><div className="faq-row">
      <div className="faq-l">
        <h2 className="h-green">Frequently Asked Questions</h2>
        {faqs.map(([q, a], i) => (
          <div key={q} className={`faq-item ${o === i ? "open" : ""}`}>
            <button onClick={() => setO(o === i ? null : i)} aria-expanded={o === i}>{q}{o === i ? <Minus size={16} /> : <Plus size={16} />}</button>
            {o === i && <p>{a}</p>}
          </div>
        ))}
      </div>
      <div className="faq-r">
        <h2>Let’s Plan Your Space</h2>
        <p>Visit our showroom or get expert guidance for your home, project or bulk requirement.</p>
        <div className="btns">
          <a className="btn btn-red" href={`tel:${PHONE.replace(/\s/g, "")}`}><Phone size={16} />Call Now</a>
          <a className="btn btn-ghost" href={WA}><WaIcon />WhatsApp Enquiry</a>
        </div>
      </div>
    </div></section>
  );
}
