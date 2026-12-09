'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { ProjectCard } from '@/components/ui/ProjectCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { VideoModal } from '@/components/ui/VideoModal';
import { PORTFOLIO_CONTENT, PORTFOLIO_FILTERS } from '@/data/site-content';
import type { PortfolioFilter, Project } from '@/types';

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('Tous');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleFilterChange = (value: string) => {
    const matchedFilter = PORTFOLIO_FILTERS.find((filter) => filter === value);
    if (matchedFilter) {
      setActiveFilter(matchedFilter);
    }
  };

  const filteredProjects =
    activeFilter === 'Tous'
      ? PORTFOLIO_CONTENT.items
      : PORTFOLIO_CONTENT.items.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            {PORTFOLIO_CONTENT.eyebrow}
          </p>
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
            {PORTFOLIO_CONTENT.title}
          </h2>
        </div>

        <Tabs
          value={activeFilter}
          onValueChange={handleFilterChange}
          className="mt-10"
        >
          <TabsList
            aria-label="Filtrer les réalisations par catégorie"
            className="flex h-auto w-full flex-wrap items-center justify-start gap-x-6 gap-y-2 rounded-none border-x-0 border-t-0 border-b border-border bg-transparent p-0"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const count =
                filter === 'Tous'
                  ? PORTFOLIO_CONTENT.items.length
                  : PORTFOLIO_CONTENT.items.filter(
                      (item) => item.category === filter
                    ).length;

              return (
                <TabsTrigger
                  key={filter}
                  value={filter}
                  className="relative rounded-none border-b-2 border-transparent bg-transparent px-0.5 pt-1 pb-3.5 text-sm font-medium text-muted-foreground shadow-none transition-colors hover:text-foreground data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
                >
                  <span>{filter}</span>
                  <span className="ml-1.5 font-mono text-[11px] text-muted-foreground/75">
                    0{count}
                  </span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value={activeFilter} className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {filteredProjects.length > 0 ? (
                  <div className="columns-1 gap-8 space-y-10 sm:columns-2 lg:columns-3">
                    {filteredProjects.map((project, index) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                        onSelect={setSelectedProject}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="border-y border-border py-12 text-center">
                    <p className="text-sm text-muted-foreground">
                      Aucun projet disponible dans cette catégorie pour le moment.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </TabsContent>
        </Tabs>
      </div>

      <VideoModal
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProject(null);
          }
        }}
      />
    </section>
  );
}
