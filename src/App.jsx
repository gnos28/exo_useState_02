import './App.css';

function App() {
  // TODO: Initialiser l'état du compteur ici

  // TODO: Créer les fonctions increment, decrement et reset ici

  return (
    <div className="App">
      <div className="exercise-container">
        <h1>Exercice: Le Compteur</h1>
        {/* TODO: Afficher la valeur du compteur ici */}
        <p>La valeur du compteur est : VOTRE_COMPTEUR_ICI</p>
        <div className="buttons">
          {/* TODO: Lier les fonctions aux boutons ici */}
          <button>Incrémenter</button>
          <button>Décrémenter</button>
          <button>Réinitialiser</button>
        </div>
      </div>
      <div className="instructions-container">
        <h2>Objectif</h2>
        <p>
          Vous devez créer un composant `App` qui affiche un compteur. Ce
          composant doit afficher la valeur actuelle du compteur et trois
          boutons :
        </p>
        <ul>
          <li>
            Un bouton "Incrémenter" qui augmente la valeur du compteur de 1.
          </li>
          <li>
            Un bouton "Décrémenter" qui diminue la valeur du compteur de 1.
          </li>
          <li>
            Un bouton "Réinitialiser" qui remet la valeur du compteur à 0.
          </li>
        </ul>
        <h2>Instructions</h2>
        <ol>
          <li>
            <strong>Initialiser l'état</strong> : Utilisez le hook `useState` pour
            créer une variable d'état appelée `count` et sa fonction de mise à
            jour `setCount`. Initialisez `count` à 0.
          </li>
          <li>
            <strong>Afficher la valeur</strong> : Affichez la valeur de `count`
            dans un paragraphe.
          </li>
          <li>
            <strong>Créer les fonctions de mise à jour</strong> :
            <ul>
              <li>
                Créez une fonction `increment` qui utilise `setCount` pour
                augmenter la valeur de `count`.
              </li>
              <li>
                Créez une fonction `decrement` qui utilise `setCount` pour
                diminuer la valeur de `count`.
              </li>
              <li>
                Créez une fonction `reset` qui utilise `setCount` pour remettre
                `count` à 0.
              </li>
            </ul>
          </li>
          <li>
            <strong>Lier les fonctions aux boutons</strong> : Ajoutez trois
            boutons à votre composant et utilisez l'événement `onClick` pour
            appeler les fonctions `increment`, `decrement` et `reset`
            respectivement.
          </li>
          <li>
            <strong>Styling (Optionnel)</strong> : Ajoutez un peu de CSS pour
            rendre votre compteur plus présentable.
          </li>
        </ol>
        <h2>Fichiers à modifier</h2>
        <ul>
          <li>
            <code>src/App.jsx</code>
          </li>
          <li>
            <code>src/App.css</code> (Optionnel)
          </li>
        </ul>
        <p>Bonne chance !</p>
      </div>
    </div>
  );
}

export default App;
