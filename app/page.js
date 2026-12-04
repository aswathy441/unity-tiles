import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { StatsBar, About, Range, Why, Inspiration } from "@/components/Sections";
import Brands from "@/components/Brands";
import { Showrooms } from "@/components/Showrooms";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
export default function Home() {
  return (<>
    <Header /><main><Hero /><StatsBar /><Range /><About /><Brands /><Why /><Showrooms /><Inspiration /><FAQ /></main><Footer />
  </>);
}
