import { About } from "@/components/sections/About";
import { BrandBanner } from "@/components/sections/BrandBanner";
import { Contact } from "@/components/sections/Contact";
import { CtaSection } from "@/components/sections/CtaSection";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import TextLoop from "@/components/TextLoop";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandBanner />
      <Stats />
      <Services />
      <section
        aria-label="Glorvia Media — Motion"
        className="overflow-hidden bg-background font-display"
      >
        <div className="flex max-h-[210px] items-center justify-center sm:max-h-[290px] lg:max-h-[360px]">
          <TextLoop
            text="GLORVIA MEDIA · CONTENT MARKETING · REELS 9:16 · DIRECTION ARTISTIQUE"
            separator="✦"
            shape="wave"
            curviness={42}
            speed={80}
            fontSize={36}
            letterSpacing={3}
            ribbon
            ribbonColor="#DC2626"
            ribbonWidth={72}
            cross
            crossColor="#0F172A"
            crossAngle={12}
            edgeFade={0.35}
            scrollBoost={1.2}
            pauseOnHover
            draggable
          />
        </div>
      </section>
      <Process />
      <About />
      <CtaSection />
      <Contact />
    </>
  );
}
