"use client";

import {
  Camera,
  Globe,
  Share2,
  Sparkles,
  TrendingUp,
  Video,
  type LucideIcon,
} from "lucide-react";

import { TextReveal } from "@/components/motion/text-reveal";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";
import { SERVICES_CONTENT } from "@/data/site-content";
import type { ServiceIconName } from "@/types";

const SERVICE_ICONS: Record<ServiceIconName, LucideIcon> = {
  Video,
  Share2,
  Sparkles,
  Camera,
  Globe,
  TrendingUp,
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="flex min-h-[100dvh] snap-start flex-col justify-center scroll-mt-20 bg-background py-20 md:block md:min-h-0 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 pb-10 sm:pb-12">
          <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            {SERVICES_CONTENT.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]"
          >
            <TextReveal
              as="span"
              text={SERVICES_CONTENT.title}
              stagger={0.055}
              blur={8}
              yOffset="35%"
              whileInView
            />
          </h2>
        </div>
      </div>

      <div className="mx-auto max-w-7xl">
        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          stackPosition="12%"
          itemDistance={48}
          itemStackDistance={18}
          itemScale={0.03}
          baseScale={0.86}
          dimAmount={0.08}
          holdDistance={64}
          className="[&>div]:px-4 sm:[&>div]:px-6 lg:[&>div]:px-8"
        >
          {SERVICES_CONTENT.items.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];

            return (
              <ScrollStackItem
                key={service.id}
                style={{ boxShadow: "none" }}
                itemClassName="h-auto! min-h-[280px] sm:min-h-[380px] rounded-2xl! border border-border bg-card! text-foreground! p-6 sm:p-12 lg:p-14 flex flex-col justify-between gap-6 sm:gap-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                    {service.number} · {service.category}
                  </span>
                  <Icon className="h-5 w-5 shrink-0 text-muted-foreground" />
                </div>

                <div className="space-y-3.5">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                    {service.title}
                  </h3>
                  <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {service.description}
                  </p>
                </div>

                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-sm font-medium text-foreground/85">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollStackItem>
            );
          })}
        </ScrollStack>
      </div>
    </section>
  );
}
