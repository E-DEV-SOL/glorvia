"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MoveRight } from "lucide-react";

import { NumberTicker } from "@/components/motion/number-ticker";
import { TextReveal } from "@/components/motion/text-reveal";
import { STATS_CONTENT } from "@/data/site-content";

interface ParsedStat {
  numeric: number | null;
  decimals: number;
  suffix: string;
}

function parseStatValue(raw: string): ParsedStat {
  const match = raw.trim().match(/^(\d+(?:[.,]\d+)?)(.*)$/);
  if (!match) {
    return { numeric: null, decimals: 0, suffix: raw };
  }

  const normalized = match[1].replace(",", ".");
  const decimalPart = normalized.split(".")[1];
  return {
    numeric: Number.parseFloat(normalized),
    decimals: decimalPart ? decimalPart.length : 0,
    suffix: match[2],
  };
}

function StatNumber({ value }: { value: string }) {
  const parsed = React.useMemo(() => parseStatValue(value), [value]);

  if (parsed.numeric === null) {
    return <span>{value}</span>;
  }

  return (
    <span className="inline-flex items-baseline tabular-nums">
      <NumberTicker
        value={parsed.numeric}
        decimals={parsed.decimals}
        blur
      />
      {parsed.suffix ? (
        <span className="text-primary">{parsed.suffix}</span>
      ) : null}
    </span>
  );
}

export function Stats() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="flex min-h-[100dvh] snap-start flex-col justify-center bg-background py-20 md:block md:min-h-0 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-8 sm:pb-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              {STATS_CONTENT.eyebrow}
            </p>
            <h2
              id="stats-heading"
              className="font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]"
            >
              <TextReveal
                as="span"
                text={STATS_CONTENT.title}
                stagger={0.055}
                blur={8}
                yOffset="35%"
                whileInView
              />
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 border-b border-border lg:grid-cols-4 lg:divide-x">
          {STATS_CONTENT.items.map((stat, index) => {
            const isBottomSm = index >= 2;
            const isRightSm = index % 2 === 1;

            return (
              <motion.div
                key={stat.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={[
                  "group relative flex flex-col justify-between px-3 py-5 transition-colors duration-200 even:pl-4 odd:pl-0 sm:px-6 sm:py-7 lg:px-7 lg:first:pl-0 lg:last:pr-0",
                  isBottomSm ? "border-t border-border lg:border-t-0" : "",
                  isRightSm ? "border-l border-border lg:border-l-0" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <p className="font-display text-2xl leading-none font-extrabold tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl lg:text-[2.75rem]">
                  <StatNumber value={stat.value} />
                </p>

                <div className="mt-3 space-y-1 sm:mt-4 sm:space-y-1.5">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary sm:text-base">
                    {stat.label}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {stat.helperText}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </motion.div>
            );
          })}
        </div>

        <Link
          href={STATS_CONTENT.ctaAction.href}
          className="group relative mt-6 flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-primary px-5 py-6 text-primary-foreground transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:mt-14 sm:flex-row sm:items-center sm:gap-6 sm:px-10 sm:py-10"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-300 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
          />

          <div className="relative z-10 space-y-1.5">
            <p className="text-xs font-medium tracking-[0.14em] text-primary-foreground/80 uppercase">
              {STATS_CONTENT.ctaDescription}
            </p>
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-primary-foreground sm:text-3xl">
              {STATS_CONTENT.ctaTitle}
            </h3>
          </div>

          <span className="relative z-10 inline-flex shrink-0 items-center gap-3 font-display text-base font-bold tracking-tight text-primary-foreground sm:text-lg">
            <span>{STATS_CONTENT.ctaAction.label}</span>
            <MoveRight className="h-5 w-5 text-primary-foreground transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
