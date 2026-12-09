"use client";

import { motion, useReducedMotion } from "motion/react";

import { TextReveal } from "@/components/motion/text-reveal";
import { PROCESS_CONTENT } from "@/data/site-content";

export function Process() {
  const prefersReducedMotion = !!useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="flex min-h-[100dvh] snap-start flex-col justify-center scroll-mt-20 bg-background py-20 md:block md:min-h-0 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:gap-6 sm:pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              {PROCESS_CONTENT.eyebrow}
            </p>
            <h2
              id="process-heading"
              className="font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]"
            >
              <TextReveal
                as="span"
                text={PROCESS_CONTENT.title}
                stagger={0.055}
                blur={8}
                yOffset="35%"
                whileInView
              />
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-right">
            {PROCESS_CONTENT.description}
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {PROCESS_CONTENT.steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group grid gap-2.5 py-5 transition-colors sm:gap-4 sm:py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-sm font-semibold tracking-wider text-primary">
                  {step.stepNumber}
                </span>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary sm:text-2xl">
                  {step.title}
                </h3>
              </div>

              <div className="space-y-2.5 md:col-span-6">
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {step.description}
                </p>
                <p className="inline-flex items-center gap-2 font-mono text-xs text-foreground/75">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{step.deliverable}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
