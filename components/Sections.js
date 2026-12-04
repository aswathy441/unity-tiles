import * as L from "lucide-react";
import { stats, range, why, inspo } from "@/lib/data";
import { Img, ArrowRight, Title } from "./ui";

const Icon = ({ n, ...p }) => { const C = L[n] || L.Circle; return <C {...p} />; };

export const StatsBar = () => (
  <section className="stats"><div className="wrap stats-row">
    {stats.map(([ic, a, b]) => (
      <div key={a} className="stat"><Icon n={ic} size={38} strokeWidth={1.3} /><p><b>{a}</b><span>{b}</span></p></div>
    ))}
  </div></section>
);

export const About = () => (
  <section id="about" className="about"><div className="about-row">
    <Img src="/images/about.jpg" className="about-img" />
    <div className="about-text">
      <span className="eyebrow">About Unity Tiles</span>
      <h2 className="h-green">A Trusted Name in<br />Tiles, Bathrooms &amp; More</h2>
      <p>Started in 2009, Unity Tiles has grown into a leading destination for tiles and complete bathroom solutions in Kodakara, Thrissur, with a branch at Erimayur, Alathur (Palakkad). We bring together top brands, a wide range and expert support to help you create spaces you’ll love.</p>
      <a href="#contact" className="btn btn-maroon">Know More About Us <ArrowRight size={16} /></a>
    </div>
    <Img src="/images/about-right.jpg" className="about-right" />
  </div></section>
);

export const Range = () => (
  <section id="range" className="range"><div className="wrap">
    <div className="range-head">
      <Title eyebrow="Explore our range">Everything for Your Space</Title>
      <p>A complete range of tiles, installation materials, fittings and sanitaryware to build beautiful and long-lasting spaces.</p>
    </div>
    <div className="cards">
      {range.map(([ic, t, d, img]) => (
        <a key={t} href="#contact" className="card">
          <Img src={img} className="card-img" />
          <div className="card-body">
            <div className="card-top"><Icon n={ic} size={24} strokeWidth={1.5} className="red" /><h3>{t}</h3></div>
            <p>{d}</p>
            <span className="circle"><ArrowRight size={14} /></span>
          </div>
        </a>
      ))}
    </div>
  </div></section>
);

export const Why = () => (
  <section className="why"><div className="wrap why-row">
    <Title>Why Choose<br />Unity Tiles?</Title>
    {why.map(([ic, t, d]) => (
      <div key={t} className="why-item">
        <span className="badge"><Icon n={ic} size={26} strokeWidth={1.4} /></span>
        <p><b>{t}</b>{d}</p>
      </div>
    ))}
  </div></section>
);

export const Inspiration = () => (
  <section id="projects" className="inspo">
    <Img src="/images/bath.jpg" className="inspo-bg" />
    <div className="inspo-row">
      <div className="inspo-text">
        <span className="eyebrow">Get inspired</span>
        <h2>Project Ideas &amp;<br />Tile Inspirations</h2>
        <p>Explore real spaces, tile combinations and bathroom ideas for your next project.</p>
      </div>
      <div className="inspo-imgs">{inspo.map((s) => <Img key={s} src={s} className="inspo-img" />)}</div>
    </div>
  </section>
);
