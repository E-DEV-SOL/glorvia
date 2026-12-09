"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageSquare } from "lucide-react";

import { TextReveal } from "@/components/motion/text-reveal";
import { Button } from "@/components/ui/button";
import { ABOUT_CONTENT, BRAND_INFO } from "@/data/site-content";
import { cn } from "@/lib/utils";

export function About() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const prefersReducedMotion = !!useReducedMotion();
  const activeValue = ABOUT_CONTENT.values[activeIndex] ?? ABOUT_CONTENT.values[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="flex min-h-[100dvh] snap-start flex-col justify-center scroll-mt-20 bg-background py-20 md:block md:min-h-0 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-16"
        >
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                {ABOUT_CONTENT.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
              >
                <TextReveal
                  as="span"
                  text={ABOUT_CONTENT.title}
                  stagger={0.055}
                  blur={8}
                  yOffset="35%"
                  whileInView
                />
              </h2>
            </div>

            

            <p
              aria-label="Glorvia Media"
              className="flex flex-wrap items-baseline gap-x-3 pt-1 font-logo text-4xl font-black tracking-tight text-foreground sm:pt-2 sm:text-6xl"
            >
              <TextReveal
                as="span"
                text="Glorvia"
                split="char"
                stagger={0.045}
                blur={10}
                yOffset="35%"
                whileInView
                once={false}
                className="inline-block"
              />
              <TextReveal
                as="span"
                text="Media"
                split="char"
                delay={0.32}
                stagger={0.045}
                blur={10}
                yOffset="35%"
                whileInView
                once={false}
                className="inline-block text-primary"
              />
            </p>
            {/* <Button
              variant="nav"
              size="sm"
              className="px-5 text-sm font-medium"
              asChild
            >
              <Link href="#contact">
                <MessageSquare className="h-4 w-4" />
                <span>Collaborer avec {BRAND_INFO.name}</span>
              </Link>
            </Button> */}
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
                {ABOUT_CONTENT.lead}
              </p>
              {ABOUT_CONTENT.paragraphs[0] ? (
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {ABOUT_CONTENT.paragraphs[0]}
                </p>
              ) : null}
            </div>

            <div className="border-t border-border pt-6">
              <div
                role="tablist"
                aria-label="Nos piliers"
                className="flex flex-wrap gap-x-7 gap-y-2 border-b border-border/70"
              >
                {ABOUT_CONTENT.values.map((value, index) => {
                  const active = index === activeIndex;
                  return (
                    <Button
                      key={value.id}
                      type="button"
                      role="tab"
                      variant="ghost"
                      aria-selected={active}
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        "relative h-auto rounded-none px-0 pt-0 pb-3 text-sm font-semibold hover:bg-transparent",
                        active
                          ? "text-foreground hover:text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span className="font-mono text-xs text-primary">
                        0{index + 1}
                      </span>
                      <span>{value.title}</span>
                      {active ? (
                        <motion.span
                          layoutId="about-pillar-underline"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                        />
                      ) : null}
                    </Button>
                  );
                })}
              </div>

              {activeValue ? (
                <div className="pt-4">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeValue.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: 0.2 }}
                      className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
                    >
                      {activeValue.description}
                    </motion.p>
                  </AnimatePresence>
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
