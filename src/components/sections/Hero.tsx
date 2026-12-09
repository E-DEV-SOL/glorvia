import Image from 'next/image';
import { ArrowDown } from 'lucide-react';

import { TextReveal } from '@/components/motion/text-reveal';
import { Button } from '@/components/ui/button';
import { HERO_CONTENT } from '@/data/site-content';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] snap-start overflow-hidden bg-background md:min-h-[560px] lg:h-[min(100svh,840px)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-standout.jpg"
          alt="Direction artistique Glorvia Media — se démarquer au cœur de la foule"
          width={2752}
          height={1536}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-background/90 via-background/50 to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-2/5 bg-gradient-to-l from-background/90 via-background/50 to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-background via-background/85 to-transparent md:h-56 lg:h-44 lg:from-background lg:via-background/60"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-end px-4 pt-20 pb-24 text-center sm:px-6 md:pb-10 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-20 lg:text-left">
        <div className="flex max-w-xs flex-col items-center space-y-2.5 lg:max-w-sm lg:items-start">
          <p className="font-display text-xs font-semibold tracking-[0.18em] text-foreground/75 uppercase">
            {HERO_CONTENT.badge}
          </p>

          <h1 className="font-display text-4xl leading-[1.02] font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <TextReveal
              as="span"
              text={HERO_CONTENT.headline}
              stagger={0.07}
              blur={10}
              yOffset="35%"
            />
            <TextReveal
              as="span"
              text={HERO_CONTENT.headlineAccent}
              delay={0.14}
              stagger={0.07}
              blur={10}
              yOffset="35%"
              className="text-primary"
            />
          </h1>
        </div>

        <div className="mt-4 flex flex-col items-center gap-3 sm:max-w-xs lg:mt-0 lg:items-end lg:text-right">
          <p className="max-w-[280px] text-sm leading-relaxed text-foreground/85 sm:text-base">
            {HERO_CONTENT.subheadline}
          </p>

          <Button asChild variant="editorial" className="group mt-1">
            <a href={HERO_CONTENT.primaryCta.href}>
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowDown className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
