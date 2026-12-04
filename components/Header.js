"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav, products, PHONE, WA } from "@/lib/data";
import { Phone, WaIcon } from "./ui";

export const Logo = ({ light }) => (
  <Link href="/" className={`logo ${light ? "light" : ""}`} aria-label="Unity Tiles home">
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2 42 22 22 42 2 22Z"/><path d="M22 9 35 22 22 35 9 22Z"/><path d="M17 15v9a5 5 0 0 0 10 0v-9" strokeWidth="2.6"/></svg>
    <span>Unity Tiles</span>
  </Link>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap hrow">
        <Logo />
        <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
          {nav.map(([l, h], i) =>
            l === "Products" ? (
              <div className="dd" key={l}>
                <a href={h}>{l} <ChevronDown size={14} /></a>
                <div className="ddmenu">{products.map((p) => <a key={p} href="#range" onClick={() => setOpen(false)}>{p}</a>)}</div>
              </div>
            ) : (
              <a key={l} href={h} className={i === 0 ? "active" : ""} onClick={() => setOpen(false)}>{l}</a>
            )
          )}
        </nav>
        <div className="hcta">
          <a className="btn btn-outline" href={`tel:${PHONE.replace(/\s/g, "")}`}><Phone size={16} />{PHONE}</a>
          <a className="wa" href={WA} aria-label="Chat on WhatsApp"><WaIcon size={24} /></a>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}
