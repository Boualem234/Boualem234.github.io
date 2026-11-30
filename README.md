<div align="center">

# Boualem El Guendouz

**Développeur Full Stack — .NET · Python / Django**

Étudiant en bachelier informatique (fin en juin 2026), à la recherche d'un premier poste.
Disponible en Belgique.

[**Site en ligne**](https://boualem234.github.io) · [LinkedIn](https://www.linkedin.com/in/elguendouz-boualem/) · [GitHub](https://github.com/Boualem234) · [E-mail](mailto:boualem.elguendouz@gmail.com)

<img src="public/og-image.png" alt="Aperçu du portfolio" width="720" />

</div>

## Profil

Je développe des applications web de bout en bout : back-end, front-end, base de données et mise en ligne.
J'ai fait mes armes sur des projets d'école exigeants, puis pendant un stage de trois mois chez **WOOGMA**, où j'ai conçu en binôme une application métier utilisée en atelier de production.

Ce que je recherche : une équipe où je peux continuer à apprendre, sur des projets réels, en **.NET / C#** ou en **Python / Django**.

## Ce que montre ce portfolio

- Mon parcours, mon stage chez WOOGMA et mes projets, en français et en anglais.
- Une page dédiée par projet : contexte, ce que j'ai fait, stack, captures d'écran.
- Mes compétences par domaine et ma formation.
- Mon CV téléchargeable en PDF.
- Un site accessible (navigation clavier, `prefers-reduced-motion`) et pensé pour le mobile.

## Projets

| Projet | Contexte | Ce que j'y ai fait | Stack |
| --- | --- | --- | --- |
| [Suivi d'atelier AUEM](https://boualem234.github.io/projets/suivi-atelier-auem) | Stage WOOGMA, binôme, Scrum | Application de suivi de production : scan de codes-barres, synchro des commandes, statistiques, calendrier des étapes, mise en ligne | Django · Django Ninja · HTMX · PostgreSQL · Chart.js · Docker |
| [GroceryBasket](https://github.com/Boualem234/ProjetFinal_WebMasterz_GroceryBasket) | Projet final, équipe de 3 | Boutique en ligne complète : catalogue, panier, calcul des taxes (TPS/TVQ), paiement PayPal | Django · MySQL · GitFlow |
| [BibliBoua](https://github.com/Boualem234/Django_Bibliotheque) | Premier projet Django | Gestion de bibliothèque : comptes, rôles et permissions, recherche, pagination | Django · MVT · ORM |
| [Chasse aux monstres](https://github.com/Boualem234/MonsterAPIDuo-main-public) | Binôme | Jeu d'exploration 5×5 : combats, captures, quêtes, consommation d'une API REST | C# · Entity Framework · MySQL |
| [AkunaEat](https://github.com/Boualem234/AKUNAeat) | Projet d'analyse et de dev | Application de livraison type Uber Eats : côté client et côté restaurateur | C# / .NET · Blazor · MVC |

## Compétences

| Back-end & API | Front-end | Données | Cloud & méthodes |
| --- | --- | --- | --- |
| C#, ASP.NET Core | JavaScript ES6+ | PostgreSQL, MySQL | Docker, Coolify |
| Python, Django, Django Ninja | HTMX, Blazor | SQL Server | OVHcloud S3, Sentry |
| API REST, Huey | Chart.js, Tabler | Modélisation relationnelle | CI/CD, Git / GitFlow |
| | FullCalendar | MVC / MVVM / MVT | Agile Scrum |

## Formation

- **Bachelier en informatique** — orientation développement d'applications
  Haute École Provinciale de Hainaut – Condorcet, Charleroi · Sept. 2023 – Juin 2026
- **Programme d'échange international**
  Cégep de Chicoutimi, Québec · Sept. – Déc. 2025

## Le site, côté technique

Le portfolio est lui-même un projet à part entière : React 19, TypeScript strict, Vite, CSS Modules, ESLint, CI GitHub Actions et déploiement automatique sur GitHub Pages.

```bash
npm ci             # installe les dépendances
npm run dev        # http://localhost:5173
npm run build      # vérification TypeScript + build de production
npm run lint       # ESLint
```

Tout le contenu (textes FR/EN, projets, compétences, formation) est séparé du code, dans `src/i18n/` et `src/data/`, sans avoir à toucher aux composants.

<details>
<summary>Structure du projet</summary>

```
src/
├── components/   éléments réutilisables (Header, BoostMeter, Lightbox…)
├── sections/     sections de la page d'accueil (Hero, Experience, Projects…)
├── pages/        accueil, étude de cas, 404
├── data/         contenu (projets, compétences, formation…)
├── i18n/         textes FR / EN et contexte de langue
├── hooks/        défilement, titre d'onglet, code Konami…
└── styles/       tokens et styles globaux
```

Le déploiement automatique est décrit dans [DEPLOIEMENT.md](DEPLOIEMENT.md).

</details>

## Contact

- Site : [boualem234.github.io](https://boualem234.github.io)
- E-mail : [boualem.elguendouz@gmail.com](mailto:boualem.elguendouz@gmail.com)
- LinkedIn : [elguendouz-boualem](https://www.linkedin.com/in/elguendouz-boualem/)
- GitHub : [Boualem234](https://github.com/Boualem234)

## Crédits

Le design initial et l'inspiration viennent de [my-portfolio](https://github.com/mdyeates/my-portfolio) de [Michael Yeates](https://michaelyeates.co.uk), publié sous licence MIT. Le code a été réécrit en React 19 + TypeScript + Vite ; les textes, les projets et les visuels sont ceux de Boualem El Guendouz.

## Licence

MIT — voir [LICENSE.md](LICENSE.md).
