import { Phone, MapPin, ArrowRight, MessageCircle } from "lucide-react";
export { Phone, MapPin, ArrowRight };
export const Img = ({ src, className = "", children }) => (
  <div className={`img ${className}`} style={{ backgroundImage: `url(${src}), linear-gradient(135deg,#d9cfc0,#b9ab98)` }} role="img" aria-hidden="true">{children}</div>
);
export const WaIcon = ({ size = 18 }) => <MessageCircle size={size} aria-hidden="true" />;
export const Title = ({ eyebrow, children, light }) => (
  <div className={`title ${light ? "light" : ""}`}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{children}</h2><i className="bar" />
  </div>
);
