# jeu-de-la-vie
Ma reproduction du jeu de la vie de John Horton Conway
[Voir la page wikipedia](https://fr.wikipedia.org/wiki/Jeu_de_la_vie)
Cette application a pour unique but le développement de mes capacités personnelles de développement.

## Pour les utilisateurs
Pas d’explication, l’interface me semble assez intuitive.

## Pour les développeurs

Piste d’amélioration:
- La grille se déplace dans me mauvais sens. La correction devrait être facile.
- Ajouter des structures prconstruires
- Améliorer la feuille CSS du menu (/css/menu.css).
- Corriger la disparition de certaines cellules, visible au bout de quelques génération avec le preset HWSS. (Ptt dû à des doublons mals filtrés qui comptent pour 2 cellules voisines vivantes)
- Ajouter un Service worker pour la gestion du cache, des MàJ, et du temps de chargement potentiel à chaque requete.

### Architecture

|—- index.html

|-- game.html

|-- menu.html

|-- css/

     |—- menu.css

     |-- game.css

|-- manifest.webmanifest

|—- app.js

|-- menu.js

|-- presets.js

|—- assets/

    |-- icon191.png

    |-- icon495.png

|—- README.md
