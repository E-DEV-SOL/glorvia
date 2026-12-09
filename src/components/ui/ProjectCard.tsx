'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

export interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index?: number;
}

export function ProjectCard({ project, onSelect, index = 0 }: ProjectCardProps) {
  const isVertical = project.format === '9:16';
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group break-inside-avoid"
    >
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-xl border border-border bg-secondary',
          isVertical ? 'aspect-[9/16]' : 'aspect-video'
        )}
      >
        <Image
          src={project.posterUrl}
          alt={project.posterAlt}
          width={project.width}
          height={project.height}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-foreground/75 via-foreground/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-card uppercase">
            {project.videoUrl ? (
              <Play className="h-3.5 w-3.5 fill-current text-primary" />
            ) : null}
            <span>Voir le projet</span>
          </span>
          <ArrowUpRight className="h-4 w-4 text-card transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={() => onSelect(project)}
          aria-label={`Ouvrir le projet ${project.title}`}
          className="absolute inset-0 h-full w-full rounded-none bg-transparent p-0 hover:bg-transparent focus-visible:ring-inset"
        />
      </div>

      <div className="mt-3.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
            {project.category}
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {project.format}
          </span>
        </div>

        <h3 className="font-display text-lg leading-snug font-bold tracking-tight text-foreground">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onSelect(project)}
            className="h-auto w-full justify-start rounded-none p-0 text-left font-display text-lg font-bold whitespace-normal text-foreground hover:bg-transparent hover:text-primary"
          >
            {project.title}
          </Button>
        </h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </div>
    </motion.article>
  );
}
