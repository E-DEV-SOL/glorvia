import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

import { TextReveal } from "@/components/motion/text-reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page introuvable (404)",
  description:
    "La page demandée est introuvable. Retournez à l’accueil de Glorvia Media ou contactez notre équipe.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex min-h-[100dvh] flex-col items-center justify-center bg-background px-4 pt-24 pb-28 text-center sm:px-6 lg:pb-24"
    >
      <div className="mx-auto max-w-xl space-y-6">
        <p className="font-display text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          Erreur 404 · Page introuvable
        </p>

        <p
          aria-hidden="true"
          className="font-logo text-[clamp(4.5rem,18vw,8.5rem)] leading-none font-black tracking-tight text-foreground select-none"
        >
          4<span className="text-primary">0</span>4
        </p>

        <h1
          id="not-found-heading"
          className="font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-5xl"
        >
          <TextReveal
            as="span"
            text="Cette scène est hors cadre."
            stagger={0.06}
            blur={10}
            yOffset="35%"
          />
        </h1>

        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          La page que vous recherchez n’existe pas ou a été déplacée. Revenez à
          l’accueil ou échangez directement avec notre équipe.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button asChild size="lg" className="h-11 px-6 font-display text-sm font-semibold">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              <span>Retour à l’accueil</span>
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 px-6 font-display text-sm font-semibold"
          >
            <Link href="/#contact">
              <Mail className="h-4 w-4 text-primary" />
              <span>Nous contacter</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
