"use client";
import { useRef } from "react";
import { MapPin, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { showrooms, reviews } from "@/lib/data";
import { ArrowRight } from "./ui";

export function Showrooms() {
  const ref = useRef(null);
  const go = (d) => ref.current?.scrollBy({ left: d * 420, behavior: "smooth" });
  return (
    <section id="contact" className="sr"><div className="wrap sr-row">
      <div className="sr-box">
        <h2>Our Showrooms</h2>
        <div className="sr-list">
          {showrooms.map(([c, t]) => (
            <div key={c} className="sr-item">
              <MapPin size={34} strokeWidth={1.2} />
              <p><b>{c}</b>{t}<a href="https://maps.google.com" target="_blank" rel="noreferrer">[Show on Map] <ArrowRight size={14} /></a></p>
            </div>
          ))}
        </div>
      </div>
      <div className="rev">
        <h2 className="h-green">Customer Voices</h2><i className="bar" />
        <div className="rev-wrap">
          <button className="arrow" onClick={() => go(-1)} aria-label="Previous review"><ChevronLeft /></button>
          <div className="rev-track" ref={ref}>
            {reviews.map(([q, w]) => (
              <figure key={w + q} className="rev-card">
                <blockquote>“{q}”</blockquote>
                <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}</div>
                <figcaption>{w}</figcaption>
              </figure>
            ))}
          </div>
          <button className="arrow" onClick={() => go(1)} aria-label="Next review"><ChevronRight /></button>
        </div>
      </div>
    </div></section>
  );
}
