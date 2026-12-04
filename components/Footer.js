import { Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { nav } from "@/lib/data";
import { Logo } from "./Header";

export default function Footer() {
  const soc = [[Instagram, "Instagram"], [Facebook, "Facebook"], [Youtube, "YouTube"], [Linkedin, "LinkedIn"]];
  return (
    <footer className="footer"><div className="wrap frow">
      <Logo light />
      <nav aria-label="Footer">{nav.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</nav>
      <div className="soc">{soc.map(([I, n]) => <a key={n} href="#" aria-label={n}><I size={18} /></a>)}</div>
    </div></footer>
  );
}
