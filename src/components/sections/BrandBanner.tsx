"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { TextReveal } from "@/components/motion/text-reveal";
import { BRANDS_BANNER_CONTENT } from "@/data/site-content";
import type { BrandPartner } from "@/types";

const MOBILE_BRAND_ROWS = [
  {
    id: "mobile-row-1",
    direction: "left",
    speed: 68,
    gap: 48,
    start: 0,
    end: 5,
    ariaLabel: "Marques partenaires — ligne 1",
  },
  {
    id: "mobile-row-2",
    direction: "right",
    speed: 58,
    gap: 54,
    start: 5,
    end: 10,
    ariaLabel: "Marques partenaires — ligne 2",
  },
  {
    id: "mobile-row-3",
    direction: "left",
    speed: 74,
    gap: 48,
    start: 10,
    end: 15,
    ariaLabel: "Marques partenaires — ligne 3",
  },
  {
    id: "mobile-row-4",
    direction: "right",
    speed: 62,
    gap: 54,
    start: 15,
    end: 20,
    ariaLabel: "Marques partenaires — ligne 4",
  },
] as const;

function toLogoItems(brands: BrandPartner[]): LogoItem[] {
  return brands.map((brand) =>
    brand.logoUrl
      ? {
          src: brand.logoUrl,
          alt: brand.name,
          width: 2000,
          height: 2000,
        }
      : {
          node: (
            <span className="font-display text-sm font-semibold text-muted-foreground">
              {brand.name}
            </span>
          ),
          ariaLabel: brand.name,
        }
  );
}

function renderBrandLogo(item: LogoItem) {
  if ("node" in item) {
    return item.node;
  }

  return (
    <Image
      src={item.src}
      alt={item.alt ?? ""}
      width={item.width ?? 2000}
      height={item.height ?? 2000}
      sizes="(max-width: 640px) 72px, 96px"
      draggable={false}
      className="pointer-events-none block h-[var(--logoloop-logoHeight)] w-auto object-contain mix-blend-multiply"
    />
  );
}

export function BrandBanner() {
  const prefersReducedMotion = useReducedMotion();

  const mobileRows = React.useMemo(
    () =>
      MOBILE_BRAND_ROWS.map((row) => ({
        ...row,
        logos: toLogoItems(
          BRANDS_BANNER_CONTENT.items.slice(row.start, row.end)
        ),
      })),
    []
  );

  const internationalLogos = React.useMemo(
    () =>
      toLogoItems(
        BRANDS_BANNER_CONTENT.items.filter(
          (brand) => brand.group === "international"
        )
      ),
    []
  );

  const localLogos = React.useMemo(
    () =>
      toLogoItems(
        BRANDS_BANNER_CONTENT.items.filter((brand) => brand.group === "local")
      ),
    []
  );

  return (
    <section
      aria-labelledby="brands-heading"
      className="flex min-h-[100dvh] snap-start flex-col justify-center overflow-x-clip bg-background py-20 md:block md:min-h-0 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-border pb-6 sm:pb-8"
        >
          <div className="max-w-2xl space-y-2.5">
            <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              {BRANDS_BANNER_CONTENT.eyebrow}
            </p>
            <h2
              id="brands-heading"
              className="font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              <TextReveal
                as="span"
                text={BRANDS_BANNER_CONTENT.title}
                stagger={0.055}
                blur={8}
                yOffset="35%"
                whileInView
              />
            </h2>
          </div>
        </motion.div>
      </div>

      <div className="mt-8 space-y-4 md:hidden">
        {mobileRows.map((row) => (
          <LogoLoop
            key={row.id}
            logos={row.logos}
            speed={row.speed}
            direction={row.direction}
            logoHeight={72}
            gap={row.gap}
            hoverSpeed={16}
            focus={0.18}
            magnify={0.35}
            fadeOut
            fadeOutWidth={0.1}
            scrollBoost={0.45}
            draggable
            intro
            renderItem={renderBrandLogo}
            ariaLabel={row.ariaLabel}
            className="py-2"
          />
        ))}
      </div>

      <div className="mt-10 hidden space-y-8 md:mt-12 md:block md:space-y-10">
        <LogoLoop
          logos={internationalLogos}
          speed={75}
          direction="left"
          logoHeight={88}
          gap={56}
          hoverSpeed={16}
          focus={0.18}
          magnify={0.35}
          fadeOut
          fadeOutWidth={0.1}
          scrollBoost={0.45}
          draggable
          intro
          renderItem={renderBrandLogo}
          ariaLabel="Marques internationales partenaires"
          className="py-3"
        />

        <LogoLoop
          logos={localLogos}
          speed={65}
          direction="right"
          logoHeight={88}
          gap={64}
          hoverSpeed={16}
          focus={0.18}
          magnify={0.35}
          fadeOut
          fadeOutWidth={0.1}
          scrollBoost={0.45}
          draggable
          intro
          renderItem={renderBrandLogo}
          ariaLabel="Marques locales partenaires"
          className="py-3"
        />
      </div>
    </section>
  );
}
