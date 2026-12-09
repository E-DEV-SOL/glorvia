# SKILL.md — Compétences & Patterns Spécifiques

## Skill 1 : Showcase Portfolio & Lecteur Vidéo Lightbox
- **Objectif :** Présenter les créations Instagram/Média de Glorvia Media (formats verticaux 9:16 et horizontaux 16:9).
- **Implémentation :**
  - Grille filtrable par catégorie (`Tous`, `Production Vidéo`, `Branding`, `Social Media`, `Photographie`).
  - Support natif du ratio `aspect-[9/16]` pour intégrer facilement leurs meilleurs Reels/TikToks sans recadrage destructif.
  - Lightbox interactive permettant de visionner le projet en haute qualité avec le brief client et les résultats obtenus.

## Skill 2 : Tunnel de Conversion & Prise de Brief
- **Objectif :** Transformer les visiteurs issus d'Instagram en leads qualifiés.
- **Implémentation :**
  - Formulaire de contact interactif en plusieurs étapes ou sélection rapide du besoin (ex. *Création de contenu*, *Gestion réseaux sociaux*, *Identité visuelle*, *Autre*).
  - Intégration d'un bouton flottant discret ou direct vers WhatsApp Business / DM Instagram.

## Skill 3 : SEO & OpenGraph Social
- **Objectif :** Optimiser le partage de liens et le référencement local/international.
- **Implémentation :**
  - Configuration complète de `metadata` dans `src/app/layout.tsx` (Title, Description, OpenGraph, Twitter Cards).
  - Balisage Schema.org (`Organization` / `ProfessionalService`) pour les moteurs de recherche.
## 3. Direction Artistique & UI/UX
- **Esthétique :** Light Mode lumineux et éditorial basé sur la règle **60% / 30% / 10%** (60% fond Off-White `#FAFAFA`, 30% surfaces blanches/gris clair & typographie sombre, 10% Rouge Primary `#DC2626` pour les CTA et accents).
- **Composants :** 100% basés sur **Shadcn UI** (aucun composant UI codé en dur).
- **Approche "Media-First" :** Les visuels, vidéos et Reels ressortent grâce au fond clair minimaliste, tout en restant optimisés (lazy loading, posters WebP).
- **Conversion :** Chaque section guide le visiteur vers une prise de contact rapide via des CTA rouges bien visibles (formulaire de brief ou redirection WhatsApp/Instagram).