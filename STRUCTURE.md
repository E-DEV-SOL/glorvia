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
    │   ├── layout.tsx        # Fonts, Navbar, Footer, Metadata SEO & JSON-LD
    │   ├── page.tsx          # Page d'accueil complète (One-Page ou Hub)
    │   ├── not-found.tsx     # Page 404 personnalisée
    │   ├── globals.css       # Variables Tailwind & styles globaux
    │   ├── robots.ts         # Règles d'indexation robots.txt
    │   ├── sitemap.ts        # Plan du site XML dynamique
    │   └── manifest.ts       # Manifeste Web App / Mobile
    ├── components/
    │   ├── layout/           # Navbar.tsx, MobileAppNav.tsx, AppPageTransition.tsx, Footer.tsx
    │   ├── sections/         # Hero.tsx, BrandBanner.tsx, Stats.tsx, Services.tsx, Process.tsx, About.tsx, CtaSection.tsx, Contact.tsx
    │   └── ui/               # Composants Shadcn (button.tsx, input.tsx, label.tsx, textarea.tsx)
    ├── data/
    │   └── site-content.ts   # Textes, liens (@glorviamedia), services et SEO
    ├── lib/
    │   └── seo.ts            # URL canonique et graphe JSON-LD Schema.org
    └── types/
        └── index.ts          # Interfaces TypeScript (Project, Service, LeadForm)