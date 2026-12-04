
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { slides, WA } from "@/lib/data";
import { MapPin, WaIcon } from "./ui";

gsap.registerPlugin(ScrollTrigger);

const NO_MOTION = "(prefers-reduced-motion: reduce)";

export default function Hero() {
  const [i, setI] = useState(0);
  const root = useRef(null);
  const first = useRef(true);

  // Automatic slide change every 6 seconds
  useEffect(() => {
    if (window.matchMedia(NO_MOTION).matches) return;

    const timer = setInterval(() => {
      setI((n) => (n + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  // GSAP entrance animation and scroll effects
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = {
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      };

      gsap.from(".hero-panel", {
        xPercent: -6,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(
        ".cats, .hero h1, .hero .sub, .hero .btns, .hero .locs, .hero .dots",
        {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.15,
        }
      );

      // Video zoom and parallax
      gsap.fromTo(
        ".hero-img",
        { yPercent: 0, scale: 1.08 },
        {
          yPercent: 12,
          scale: 1.2,
          ease: "none",
          scrollTrigger: st,
        }
      );

      // Text scroll animation
      gsap.to(".hero-copy", {
        yPercent: -14,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: st,
      });
    }, root);

    return () => mm.revert();
  }, []);

  // Animate text when slide changes
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }

    if (window.matchMedia(NO_MOTION).matches) return;

    gsap.fromTo(
      root.current.querySelectorAll(".hero h1, .hero .sub"),
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        overwrite: true,
      }
    );
  }, [i]);

  const s = slides[i];

  return (
    <section className="hero" ref={root}>
      {/* Background video */}
      <video
        key={s.video}
        className="hero-img"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={s.poster || undefined}
      >
        <source src={s.video} type="video/mp4" />
      </video>

      {/* Dark overlay for text readability */}
      <div className="hero-overlay"></div>

      {/* Hero content */}
      <div className="hero-panel">
        <div className="hero-copy">
          <p className="cats">
            Tiles | Adhesives | CP Fittings | Sanitaryware
          </p>

          <h1>{s.title}</h1>

          <p className="sub">{s.sub}</p>

          <div className="btns">
            <a href="#contact" className="btn btn-red">
              <MapPin size={16} />
              Visit Our Showroom
            </a>

            <a
              href={WA}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaIcon />
              Enquire on WhatsApp
            </a>
          </div>

          <div className="locs">
            <div>
              <MapPin />
              <p>
                <b>Kodakara, Thrissur</b>
                <br />
                (Main Showroom)
              </p>
            </div>

            <div>
              <MapPin />
              <p>
                <b>Erimayur, Palakkad</b>
                <br />
                (Alathur)
              </p>
            </div>
          </div>
        </div>

        {/* Slide navigation */}
        <div className="dots">
          {slides.map((_, n) => (
            <button
              key={n}
              className={n === i ? "on" : ""}
              onClick={() => setI(n)}
              aria-label={`Slide ${n + 1}`}
              aria-current={n === i ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
