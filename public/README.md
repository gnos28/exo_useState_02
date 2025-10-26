# Exercice: Le Compteur

Cet exercice a pour but de vous familiariser avec le hook `useState` de React.

## Objectif

Vous devez créer un composant `App` qui affiche un compteur. Ce composant doit afficher la valeur actuelle du compteur et trois boutons :

*   Un bouton "Incrémenter" qui augmente la valeur du compteur de 1.
*   Un bouton "Décrémenter" qui diminue la valeur du compteur de 1.
*   Un bouton "Réinitialiser" qui remet la valeur du compteur à 0.

## Instructions

1.  **Initialiser l'état** : Utilisez le hook `useState` pour créer une variable d'état appelée `count` et sa fonction de mise à jour `setCount`. Initialisez `count` à 0.
2.  **Afficher la valeur** : Affichez la valeur de `count` dans un paragraphe.
3.  **Créer les fonctions de mise à jour** :
    *   Créez une fonction `increment` qui utilise `setCount` pour augmenter la valeur de `count`.
    *   Créez une fonction `decrement` qui utilise `setCount` pour diminuer la valeur de `count`.
    *   Créez une fonction `reset` qui utilise `setCount` pour remettre `count` à 0.
4.  **Lier les fonctions aux boutons** : Ajoutez trois boutons à votre composant et utilisez l'événement `onClick` pour appeler les fonctions `increment`, `decrement` et `reset` respectivement.
5.  **Styling (Optionnel)** : Ajoutez un peu de CSS pour rendre votre compteur plus présentable.

## Fichiers à modifier

*   `src/App.jsx`
*   `src/App.css` (Optionnel)

Bonne chance !