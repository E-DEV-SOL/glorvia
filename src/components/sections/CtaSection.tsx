"use client";

import { AtSign } from "lucide-react";

import { ExpandingArrowButton } from "@/components/motion/expanding-arrow-button";
import { Magnetic } from "@/components/motion/magnetic";
import { TextReveal } from "@/components/motion/text-reveal";
import { Button } from "@/components/ui/button";
import { CONTACT_CONTENT } from "@/data/site-content";
import { navigateToSection } from "@/lib/app-navigation";

export function CtaSection() {
  const scrollToContact = () => {
    navigateToSection("contact");
  };

  return (
    <section
      aria-labelledby="cta-heading"
      className="flex min-h-[100dvh] snap-start flex-col justify-center bg-background py-20 md:block md:min-h-0 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="font-display text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Prochaine étape
          </p>

          <h2
            id="cta-heading"
            className="font-display text-3xl leading-[1.06] font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]"
          >
            <TextReveal
              as="span"
              text={["Transformons votre image", "en contenu qui marque."]}
              stagger={0.07}
              blur={10}
              yOffset="35%"
              whileInView
            />
          </h2>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            De la stratégie éditoriale au tournage, créons des prises de parole
            pensées pour retenir l’attention et convertir.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <ExpandingArrowButton
              onClick={scrollToContact}
              className="cursor-pointer font-display"
            >
              Démarrer un projet
            </ExpandingArrowButton>

            <Magnetic strength={0.28}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-16 rounded-full px-7 text-base"
              >
                <a
                  href={CONTACT_CONTENT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <AtSign className="h-4 w-4 text-primary" />
                  <span>@glorviamedia</span>
                </a>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
