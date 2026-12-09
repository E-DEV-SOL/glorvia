# RULES.md — Règles de Développement Strictes

## 1. Architecture & Code
- **TypeScript Strict :** Aucun type `any` autorisé. Définir des interfaces propres dans `src/types/`.
- **Composants Modulaires :** Un fichier = une responsabilité unique. Limiter les composants à 150-200 lignes maximum.
- **Server vs Client Components :** Privilégier les React Server Components (RSC) par défaut. N'ajouter `'use client'` qu'aux composants nécessitant de l'interactivité (modales, lecteurs vidéo, animations Framer Motion).

## 2. UI Library & Composants (Shadcn UI Obligatoire)
- **Zéro Hardcoding de Composants :** Ne jamais coder manuellement des éléments UI standards (boutons, inputs, modales/dialogs, cartes, badges, accordéons, tabs, sheets/menus mobiles). Utiliser systématiquement les composants officiels de **Shadcn UI** (`@/components/ui/...`).
- **Personnalisation via Variants :** Si un style spécifique est requis pour un composant Shadcn, étendre ses variants via `cva` (Class Variance Authority) dans le fichier du composant UI plutôt que de réécrire un élément HTML brut.
- **Variables CSS sémantiques :** Ne jamais hardcoder de codes hexadécimaux (`#...`) directement dans les classes Tailwind des composants. Utiliser uniquement les tokens sémantiques configurés dans `globals.css` (`bg-background`, `text-foreground`, `bg-card`, `bg-primary`, `text-primary-foreground`, `border-border`).

## 3. Système de Couleurs — Règle du 60% / 30% / 10% (Light Mode)
L'interface doit reposer sur un thème clair lumineux, moderne et épuré, structuré strictement selon la règle des proportions **60-30-10** :
- **60% — Couleur Dominante (Background Principal) :** Blanc cassé / Off-White doux (`#FAFAFA` ou `#F8F9FA`) pour les arrière-plans de pages afin d'éviter la fatigue visuelle du blanc pur tout en gardant un rendu ultra-clean.
- **30% — Couleur Secondaire (Surfaces, Cartes & Typographie) :** Blanc pur (`#FFFFFF`) ou gris très léger (`#F1F5F9`) pour les cartes, conteneurs et sections contrastées, combiné à un gris anthracite profond (`#0F172A` / `#18181B`) pour les textes principaux et bordures subtiles (`#E2E8F0`).
- **10% — Couleur d'Accent (Primary Color = Rouge) :** Rouge vif et dynamique (`#DC2626` / `#E11D48`) réservé exclusivement aux éléments à fort impact : boutons d'action principaux (CTA), états actifs, badges clés, soulignements d'accroche et indicateurs de conversion.

## 4. Performance & Médias (Critique pour une agence média)
- **Images :** Utiliser obligatoirement `next/image` avec des attributs `alt` descriptifs et des dimensions explicites pour éviter le Cumulative Layout Shift (CLS).
- **Vidéos / Reels :** Ne jamais charger de vidéos lourdes en autoplay simultané. Utiliser des miniatures légères (posters) et déclencher la lecture vidéo au survol ou à l'ouverture d'un `Dialog` (Shadcn UI).

## 5. Responsive & Accessibilité
- **Mobile-First :** La majorité du trafic proviendra de la bio Instagram (`@glorviamedia`). Utiliser le composant `Sheet` de Shadcn UI pour la navigation mobile et garantir une ergonomie au pouce irréprochable.
- **Accessibilité (a11y) :** Respecter les ratios de contraste WCAG AA (notamment le texte blanc sur les boutons rouges `#DC2626`) et conserver les attributs ARIA natifs de Radix/Shadcn.

## 6. Gestion des Contenus
- Centraliser toutes les données statiques (services, projets portfolio, liens sociaux, témoignages) dans `src/data/site-content.ts` pour faciliter les mises à jour futures.