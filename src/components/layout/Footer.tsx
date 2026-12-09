import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Globe,
  Mail,
  MessageCircle,
  Video,
  type LucideIcon,
} from "lucide-react";

import {
  BRAND_INFO,
  CONTACT_CONTENT,
  FOOTER_CONTENT,
  NAV_ITEMS,
  SOCIAL_LINKS,
} from "@/data/site-content";
import type { SocialPlatform } from "@/types";

const SOCIAL_ICON_MAP: Record<SocialPlatform, LucideIcon> = {
  Instagram: AtSign,
  WhatsApp: MessageCircle,
  TikTok: Video,
  YouTube: Video,
  LinkedIn: Globe,
};

export function Footer() {
  const activeSocials = SOCIAL_LINKS.filter((social) => !social.isPlaceholder);

  return (
    <footer className="snap-start overflow-hidden border-t border-border bg-background pb-24 text-foreground lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              aria-label={`${BRAND_INFO.name} — Accueil`}
              className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Image
                src="/images/Logos/glorvia-lockup.png"
                alt={BRAND_INFO.logoAlt}
                width={720}
                height={1136}
                sizes="96px"
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {FOOTER_CONTENT.quickLinksTitle}
            </h3>
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {FOOTER_CONTENT.socialsTitle}
            </h3>
            <ul className="divide-y divide-border border-y border-border">
              {activeSocials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.platform];

                return (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-3 transition-colors hover:text-primary"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-primary" />
                        <span className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                          {social.label}
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span>{social.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </span>
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="group flex items-center justify-between gap-3 py-3 transition-colors hover:text-primary"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                      Email
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span>{CONTACT_CONTENT.email}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{FOOTER_CONTENT.copyright}</p>
          <a
            href="#hero"
            className="group inline-flex items-center gap-1.5 font-medium text-foreground/75 transition-colors hover:text-primary"
          >
            <span>Haut de page</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto w-full max-w-[1600px] overflow-hidden px-2 pt-6 text-center sm:px-4 lg:pt-8"
      >
        <p className="-mb-2 font-logo text-[clamp(4rem,20vw,19rem)] leading-[0.82] font-black tracking-[-0.03em] text-foreground/[0.09] uppercase select-none [mask-image:linear-gradient(to_bottom,black_22%,transparent_96%)] sm:-mb-4 lg:-mb-6">
          {BRAND_INFO.name.split(" ")[0]}
        </p>
      </div>
    </footer>
  );
}
