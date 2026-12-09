'use client';

import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, Clock, Film, Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

export interface VideoModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VideoModal({ project, open, onOpenChange }: VideoModalProps) {
  const isOpen = open && project !== null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto p-5 sm:p-7">
        {project ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
            <div
              className={cn(
                'flex items-center justify-center rounded-xl border border-border bg-secondary p-2',
                project.format === '9:16' ? 'md:col-span-5' : 'md:col-span-7'
              )}
            >
              <div
                className={cn(
                  'relative w-full overflow-hidden rounded-lg bg-background',
                  project.format === '9:16'
                    ? 'mx-auto aspect-[9/16] max-h-[62vh] max-w-[320px]'
                    : 'aspect-video'
                )}
              >
                {project.videoUrl ? (
                  <video
                    key={project.id}
                    controls
                    playsInline
                    preload="metadata"
                    poster={project.posterUrl}
                    className="h-full w-full object-cover"
                  >
                    <source src={project.videoUrl} />
                  </video>
                ) : (
                  <>
                    <Image
                      src={project.posterUrl}
                      alt={project.posterAlt}
                      width={project.width}
                      height={project.height}
                      sizes="(max-width: 768px) 90vw, 420px"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-lg border border-border bg-card/95 px-3 py-2 text-xs text-muted-foreground shadow-xs backdrop-blur-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                        <Film className="h-3.5 w-3.5 text-primary" />
                        Aperçu visuel · {project.format}
                      </span>
                      <span>Vidéo HD sur demande</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div
              className={cn(
                'flex flex-col gap-4',
                project.format === '9:16' ? 'md:col-span-7' : 'md:col-span-5'
              )}
            >
              <DialogHeader className="text-left">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge variant="accentSubtle">{project.category}</Badge>
                  <Badge variant="secondary">{project.format}</Badge>
                  {project.duration ? (
                    <Badge variant="outline">
                      <Clock className="h-3 w-3 text-primary" />
                      {project.duration}
                    </Badge>
                  ) : null}
                </div>
                <DialogTitle className="font-display text-xl sm:text-2xl">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="pt-1 text-sm">
                  {project.client} · {project.year}
                </DialogDescription>
              </DialogHeader>

              <Separator />

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Brief & Intention
                </h4>
                <p className="text-sm leading-relaxed text-foreground">
                  {project.summary}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.brief}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Livrables produits
                </h4>
                <ul className="space-y-1.5">
                  {project.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-secondary p-3.5">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  Résultats & Impact
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  {project.results}
                </p>
              </div>

              <Button asChild size="lg" className="mt-1 w-full">
                <a href="#contact" onClick={() => onOpenChange(false)}>
                  Lancer un projet similaire
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
