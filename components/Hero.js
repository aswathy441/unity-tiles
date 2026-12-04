"use client";
import { useEffect, useState } from "react";
import { slides, WA } from "@/lib/data";
import { Img, MapPin, WaIcon } from "./ui";

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];
  return (
    <section className="hero">
      <Img src={s.img} className="hero-img" />
      <div className="hero-panel">
        <div className="hero-copy">
          <p className="cats">Tiles | Adhesives | CP Fittings | Sanitaryware</p>
          <h1>{s.title}</h1>
          <p className="sub">{s.sub}</p>
          <div className="btns">
            <a href="#contact" className="btn btn-red"><MapPin size={16} />Visit Our Showroom</a>
            <a href={WA} className="btn btn-ghost"><WaIcon />Enquire on WhatsApp</a>
          </div>
          <div className="locs">
            <div><MapPin /><p><b>Kodakara, Thrissur</b><br />(Main Showroom)</p></div>
            <div><MapPin /><p><b>Erimayur, Palakkad</b><br />(Alathur)</p></div>
          </div>
        </div>
        <div className="dots">{slides.map((_, n) => <button key={n} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} />)}</div>
      </div>
    </section>
  );
}
