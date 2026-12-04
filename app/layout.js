import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
const serif = Playfair_Display({ subsets: ["latin"], variable: "--serif" });
const sans = Inter({ subsets: ["latin"], variable: "--sans" });
export const metadata = {
  title: "Unity Tiles | Tiles, Bathrooms & More in Thrissur and Palakkad",
  description: "Tiles, adhesives, CP fittings and sanitaryware at Kodakara, Thrissur and Erimayur, Palakkad. Since 2009.",
};
export default function RootLayout({ children }) {
  return (<html lang="en"><body className={`${serif.variable} ${sans.variable}`}>{children}</body></html>);
}
