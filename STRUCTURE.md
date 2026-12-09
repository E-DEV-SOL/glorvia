# STRUCTURE.md — Arborescence des Fichiers

```text
glorvia-media/
├── AGENTS.md                 # Contexte global et rôle de l'IA
├── RULES.md                  # Règles strictes de code et performance
├── SKILL.md                  # Patterns UI/UX et fonctionnalités clés
├── STRUCTURE.md              # Architecture du dossier src
├── public/
│   ├── images/               # Logos, placeholders, posters vidéo
│   └── videos/               # Extraits optimisés (MP4/WebM)
└── src/
    ├── app/
    │   ├── layout.tsx        # Fonts, Navbar, Footer, Metadata SEO
    │   ├── page.tsx          # Page d'accueil complète (One-Page ou Hub)
    │   └── globals.css       # Variables Tailwind & styles globaux
    ├── components/
    │   ├── layout/           # Navbar.tsx, Footer.tsx
    │   ├── sections/         # Hero.tsx, BrandBanner.tsx, Stats.tsx, Services.tsx, Portfolio.tsx, Process.tsx, About.tsx, CtaSection.tsx, Contact.tsx
    │   └── ui/               # Composants Shadcn + VideoModal.tsx, ProjectCard.tsx
    ├── data/
    │   └── site-content.ts   # Textes, liens (@glorviamedia), services et projets
    └── types/
        └── index.ts          # Interfaces TypeScript (Project, Service, LeadForm)