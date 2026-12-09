"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { BRAND_INFO, NAV_ITEMS } from "@/data/site-content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const desktopNavItems = NAV_ITEMS.filter((item) => item.href !== "#contact");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-background/85 shadow-xs backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {!scrolled ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/85 via-background/45 to-transparent backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]"
        />
      ) : null}

      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-16 lg:px-8">
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 lg:flex"
        >
          {desktopNavItems.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              asChild
              className="px-3 text-sm font-medium text-foreground/80 transition-colors duration-200 hover:bg-transparent hover:text-foreground"
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        <Link
          href="/"
          className="absolute left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label={`${BRAND_INFO.name} — Accueil`}
        >
          <Image
            src="/images/Logos/glorvia-mark.png"
            alt=""
            aria-hidden="true"
            width={897}
            height={1196}
            priority
            sizes="28px"
            className="h-6 w-auto object-contain sm:h-7"
          />
          <Image
            src="/images/Logos/glorvia-wordmark.png"
            alt={BRAND_INFO.logoAlt}
            width={1206}
            height={272}
            priority
            sizes="120px"
            className="h-[19px] w-auto object-contain sm:h-[22px]"
          />
        </Link>

        <Button
          variant="nav"
          size="sm"
          className="hidden px-4 text-sm font-medium lg:inline-flex"
          asChild
        >
          <Link href="#contact">Contact</Link>
        </Button>
      </div>
    </header>
  );
}
