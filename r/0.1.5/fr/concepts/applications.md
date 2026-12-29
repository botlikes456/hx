# Applications recommandées

## Bien adapté

HX cible les applications où les formulaires et les données constituent le produit :

- **Outils internes d'entreprise et consoles d'administration** — écrans CRUD, circuits d'approbation, configuration back-office.
- **Applications riches en formulaires** — formulaires longs, ensembles de champs dynamiques et assistants multi-étapes où de nombreux contrôles lisent et écrivent un même modèle.
- **Espaces de travail denses en données** — tableaux, filtres, panneaux de détail et éditeurs sur les mêmes objets ; la liaison évite de copier les lignes entre les composants.
- **Coordination entre composants** — un sélecteur dans un panneau mettant à jour un résumé dans un autre, ou un tableau se rafraîchissant depuis un modèle de formulaire, sans remonter l'état vers un parent commun.
- **Bundles sensibles aux dépendances** — applications qui ne peuvent pas se permettre un runtime CSS-in-JS ou une bibliothèque de formulaires au-dessus de React.

## Moins adapté

- **Pages statiques minuscules** où quelques champs de saisie contrôlés sont plus simples que l'adoption d'une couche de données.
- **Architectures engagées envers l'état React comme unique source de vérité** (par exemple, un store Redux immuable avec des exigences de retour dans le temps). HX peut toujours afficher de telles données, mais conserver un modèle réactif comme seconde source de vérité va à l'encontre de l'objectif.
