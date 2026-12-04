"use client";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { brands } from "@/lib/data";
import { Title } from "./ui";

export default function Brands() {
  const ref = useRef(null);
  const go = (d) => ref.current?.scrollBy({ left: d * 300, behavior: "smooth" });
  return (
    <section id="brands" className="brands"><div className="wrap brands-row">
      <Title>Top Brands<br />Under One Roof</Title>
      <button className="arrow plain" onClick={() => go(-1)} aria-label="Previous brands"><ChevronLeft /></button>
      <div className="brand-track" ref={ref}>
        {brands.map(([n, c, w, sub]) => (
          <div key={n} className={`brand ${w}`} style={{ color: c }}>{n}{sub && <small>{sub}</small>}</div>
        ))}
      </div>
      <button className="arrow plain" onClick={() => go(1)} aria-label="Next brands"><ChevronRight /></button>
    </div></section>
  );
}
