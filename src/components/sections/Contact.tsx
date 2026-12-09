"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  AtSign,
  CheckCircle2,
  Mail,
  Phone,
  X,
  type LucideIcon,
} from "lucide-react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
} from "@/components/motion/combobox";
import { SendButton } from "@/components/motion/send-button";
import { TextReveal } from "@/components/motion/text-reveal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_CONTENT, SERVICES_CONTENT } from "@/data/site-content";

interface MessageFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_MESSAGE: MessageFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const GENERAL_SUBJECTS = [
  {
    id: "subject-360",
    label: "Accompagnement 360° & Stratégie",
    keywords: ["complet", "global", "devis", "stratégie", "360"],
  },
  {
    id: "subject-partnership",
    label: "Partenariat & Collaboration",
    keywords: ["collab", "influence", "marque", "presse", "partenaire"],
  },
  {
    id: "subject-other",
    label: "Autre demande",
    keywords: ["question", "information", "général", "autre"],
  },
] as const;

const CHANNEL_ICONS: Record<string, LucideIcon> = {
  "channel-instagram": AtSign,
  "channel-whatsapp": Phone,
  "channel-email": Mail,
};

export function Contact() {
  const formRef = React.useRef<HTMLFormElement>(null);
  const [form, setForm] = React.useState<MessageFormState>(INITIAL_MESSAGE);
  const [sent, setSent] = React.useState(false);
  const prefersReducedMotion = !!useReducedMotion();

  const activeChannels = CONTACT_CONTENT.channels.filter(
    (channel) => !channel.isPlaceholder
  );

  React.useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 6000);
    return () => clearTimeout(timer);
  }, [sent]);

  const handleSendMessage = async () => {
    setSent(false);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setForm(INITIAL_MESSAGE);
    setSent(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="flex min-h-[100dvh] snap-start flex-col justify-center scroll-mt-20 bg-background pt-20 pb-24 md:block md:min-h-0 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                {CONTACT_CONTENT.eyebrow}
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
              >
                <TextReveal
                  as="span"
                  text={CONTACT_CONTENT.title}
                  stagger={0.055}
                  blur={8}
                  yOffset="35%"
                  whileInView
                />
              </h2>
              <p className="max-w-md pt-1 text-base leading-relaxed text-muted-foreground">
                {CONTACT_CONTENT.description}
              </p>
            </div>

            <div className="max-w-sm divide-y divide-border/70 border-y border-border/70">
              {activeChannels.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id] ?? Mail;
                const isExternal = channel.href.startsWith("http");

                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 py-3.5 text-sm text-foreground transition-colors hover:text-primary"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0 text-primary" />
                      <span className="font-display font-bold">
                        {channel.value}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 sm:p-10 lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={(e) => e.preventDefault()}
              className="space-y-6"
            >
              <AnimatePresence initial={false}>
                {sent && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: -8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: -6 }
                    }
                    transition={{ duration: 0.2 }}
                    className="flex items-start justify-between gap-3 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <div className="space-y-0.5">
                        <p className="font-display text-sm font-bold text-foreground">
                          Brief envoyé avec succès
                        </p>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          Merci pour votre message ! Nous revenons vers vous très rapidement.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      aria-label="Fermer la notification"
                      className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label
                        htmlFor="contact-name"
                        className="font-display text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                      >
                        Nom ou marque *
                      </Label>
                      <Input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Ex. Sarah Benali ou @marque"
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="h-11 bg-background font-sans text-base"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="contact-email"
                        className="font-display text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                      >
                        Email *
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="vous@marque.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="h-11 bg-background font-sans text-base"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="font-display text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Service ou sujet
                    </Label>
                    <Combobox
                      value={form.subject}
                      onValueChange={(value) =>
                        setForm((prev) => ({ ...prev, subject: value }))
                      }
                      labels={{
                        inputLabel: "Service ou sujet",
                        inputPlaceholder: "Rechercher un service ou sujet...",
                        listLabel: "Services et sujets",
                        empty: "Aucun service trouvé.",
                      }}
                    >
                      <ComboboxTrigger className="h-11 w-full rounded-md border-border bg-background px-3.5 text-base font-sans hover:border-foreground/30 focus-within:ring-2 focus-within:ring-ring/50">
                        <ComboboxInput
                          aria-label="Service ou sujet"
                          placeholder="Sélectionner un service ou un sujet..."
                          className="text-base placeholder:text-muted-foreground"
                        />
                      </ComboboxTrigger>
                      <ComboboxContent className="rounded-xl border-border bg-card shadow-lg">
                        <ComboboxList ariaLabel="Services et sujets">
                          <ComboboxEmpty>Aucun service trouvé.</ComboboxEmpty>
                          <ComboboxGroup>
                            <ComboboxLabel>Nos Services</ComboboxLabel>
                            {SERVICES_CONTENT.items.map((service) => {
                              const fullLabel = `${service.title} — ${service.category}`;
                              return (
                                <ComboboxItem
                                  key={service.id}
                                  value={fullLabel}
                                  textValue={fullLabel}
                                  keywords={[
                                    service.title,
                                    service.category,
                                    service.description,
                                  ]}
                                  className="rounded-lg py-2"
                                >
                                  <span className="flex min-w-0 flex-1 items-baseline justify-between gap-2">
                                    <span className="truncate font-medium text-foreground">
                                      {service.title}
                                    </span>
                                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                                      {service.category}
                                    </span>
                                  </span>
                                </ComboboxItem>
                              );
                            })}
                          </ComboboxGroup>
                          <ComboboxSeparator />
                          <ComboboxGroup>
                            <ComboboxLabel>Autres sujets</ComboboxLabel>
                            {GENERAL_SUBJECTS.map((item) => (
                              <ComboboxItem
                                key={item.id}
                                value={item.label}
                                textValue={item.label}
                                keywords={[...item.keywords]}
                                className="rounded-lg py-2"
                              >
                                {item.label}
                              </ComboboxItem>
                            ))}
                          </ComboboxGroup>
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="contact-message"
                      className="font-display text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                    >
                      Votre projet *
                    </Label>
                    <Textarea
                      id="contact-message"
                      required
                      placeholder="Décrivez brièvement vos objectifs, formats souhaités ou délais..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      className="min-h-[130px] resize-none bg-background font-sans text-base"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-xs text-muted-foreground">
                      Réponse rapide · Sans engagement
                    </span>

                    <SendButton
                      labels={{
                        send: CONTACT_CONTENT.submitLabel,
                        sending: "Envoi...",
                        sent: "Envoyé",
                      }}
                      onClick={(event) => {
                        if (!formRef.current?.reportValidity()) {
                          event.preventDefault();
                        }
                      }}
                      onSend={handleSendMessage}
                      className="h-11 px-5 font-display text-sm font-semibold"
                    />
                  </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
