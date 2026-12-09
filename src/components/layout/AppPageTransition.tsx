"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { APP_NAVIGATE_EVENT, navigateToSection } from "@/lib/app-navigation";

export function AppPageTransition() {
  const [transitioning, setTransitioning] = React.useState(false);
  const prefersReducedMotion = !!useReducedMotion();
  const timersRef = React.useRef<number[]>([]);

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const performSwitch = React.useCallback(
    (targetId: string) => {
      const target = document.getElementById(targetId);
      if (!target) return;

      const isMobile = window.matchMedia("(max-width: 1023px)").matches;
      const targetTop = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY
      );
      const distance = Math.abs(window.scrollY - targetTop);

      if (!isMobile || prefersReducedMotion || distance < 48) {
        window.scrollTo({
          top: targetTop,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        window.history.replaceState(null, "", `#${targetId}`);
        return;
      }

      clearTimers();
      setTransitioning(true);

      const jumpTimer = window.setTimeout(() => {
        window.scrollTo({ top: targetTop, behavior: "instant" });
        window.history.replaceState(null, "", `#${targetId}`);

        const revealTimer = window.setTimeout(() => {
          setTransitioning(false);
        }, 40);
        timersRef.current.push(revealTimer);
      }, 150);

      timersRef.current.push(jumpTimer);
    },
    [clearTimers, prefersReducedMotion]
  );

  React.useEffect(() => {
    const onNavigate = (event: Event) => {
      const customEvent = event as CustomEvent<{ id?: string }>;
      const targetId = customEvent.detail?.id;
      if (targetId) {
        performSwitch(targetId);
      }
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (!window.matchMedia("(max-width: 1023px)").matches) {
        return;
      }

      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const id = href.slice(1);
      if (!document.getElementById(id)) return;

      event.preventDefault();
      navigateToSection(id);
    };

    window.addEventListener(APP_NAVIGATE_EVENT, onNavigate);
    document.addEventListener("click", onDocumentClick);

    return () => {
      clearTimers();
      window.removeEventListener(APP_NAVIGATE_EVENT, onNavigate);
      document.removeEventListener("click", onDocumentClick);
    };
  }, [clearTimers, performSwitch]);

  return (
    <AnimatePresence>
      {transitioning ? (
        <motion.div
          key="app-page-switch"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-30 bg-background/95 backdrop-blur-xs"
        />
      ) : null}
    </AnimatePresence>
  );
}
