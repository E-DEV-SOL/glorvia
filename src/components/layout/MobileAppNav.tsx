"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Compass, Home, Layers, Send, Sparkles } from "lucide-react";

import { APP_NAVIGATE_EVENT } from "@/lib/app-navigation";
import { cn } from "@/lib/utils";

const APP_TABS = [
  { id: "hero", label: "Accueil", href: "#hero", icon: Home },
  { id: "services", label: "Services", href: "#services", icon: Sparkles },
  { id: "process", label: "Méthode", href: "#process", icon: Layers },
  { id: "about", label: "À propos", href: "#about", icon: Compass },
  { id: "contact", label: "Contact", href: "#contact", icon: Send },
] as const;

export function MobileAppNav() {
  const [activeId, setActiveId] = React.useState<string>("hero");

  React.useEffect(() => {
    const sections = APP_TABS.map((tab) => document.getElementById(tab.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));

    const onNavigate = (event: Event) => {
      const targetId = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (targetId && APP_TABS.some((tab) => tab.id === targetId)) {
        setActiveId(targetId);
      }
    };

    window.addEventListener(APP_NAVIGATE_EVENT, onNavigate);
    return () => {
      observer.disconnect();
      window.removeEventListener(APP_NAVIGATE_EVENT, onNavigate);
    };
  }, []);

  return (
    <nav
      aria-label="Navigation mobile rapide"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-2xl border border-border/80 bg-background/85 p-1.5 shadow-lg backdrop-blur-xl backdrop-saturate-150 lg:hidden"
    >
      <ul className="grid grid-cols-5 items-center gap-1">
        {APP_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeId === tab.id;

          return (
            <li key={tab.id}>
              <Link
                href={tab.href}
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[10px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="mobile-app-nav-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-xl bg-primary/10"
                  />
                ) : null}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10 font-display tracking-tight">
                  {tab.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
