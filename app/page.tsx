import Hero from "@/components/Hero";
import About from "@/components/About";
import StatsStrip from "@/components/StatsStrip";
import OurWork from "@/components/OurWork";
import DonateBanner from "@/components/DonateBanner";
import Gallery from "@/components/Gallery";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <StatsStrip />
      <OurWork />
      <DonateBanner />
      <Gallery />
      <Newsletter />
    </>
  );
}