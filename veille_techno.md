# Dossier de veille technologique – MSPR 1

## 1. Choix du Framework Frontend
**React** vs **Vue** vs **Angular** :
- **React** : le plus populaire, composants réutilisables, Vite ultra rapide
- **Vue** : plus accessible mais moins compatible avec certaines libs
- **Angular** : lourd, surdimensionné pour un projet comme Náttmál

## 2. TailwindCSS vs Bootstrap
- **Tailwind** : plus souple, design system réutilisable
- **Bootstrap** : rapide mais rigide, moins bon pour design immersif

## 3. Cartographie : Carte SVG interactive
- Intégration légère via SVG et `react-zoom-pan-pinch`
- Meilleur contrôle graphique et compatibilité mobile
- Alternative à Leaflet pour les plans statiques stylisés
- Leaflet reste utile pour des cartes géolocalisées (OpenStreetMap, Mapbox)

## 4. Accessibilité mobile et UX
- Design mobile-first
- Zones cliquables larges
- Navigation simple sans surcharge cognitive

## 5. RGPD et sécurité backend
- Authentification Django sécurisée
- Stockage limité des données
- Utilisation de Stripe pour la conformité PCI

## 6. Alternatives à Stripe pour la billetterie
- **PayPal** : très répandu mais intégration moins fluide avec React et Django.
- **Mollie** : bonne documentation, plus accessible en Europe.
- **Lemonway** : solution française utilisée dans l'événementiel, mais moins flexible côté dev.
- **Stripe** reste le plus adapté ici pour son intégration fluide avec Django et son support des webhooks.

## 7. Autres frameworks backend considérés
- **FastAPI** : très rapide et moderne, parfait pour des APIs REST simples. Moins bon pour une interface admin.
- **Flask** : plus minimaliste, mais nécessite d’ajouter manuellement beaucoup de briques.
- **Express (Node.js)** : bonne intégration JS/TS mais demande de gérer plus de structure soi-même.
- **Django** reste un excellent compromis car il propose une admin prête à l'emploi, une gestion ORM, et une bonne documentation.

## Sources
- https://reactjs.org
- https://tailwindcss.com
- https://developer.mozilla.org
- https://stripe.com/docs/security