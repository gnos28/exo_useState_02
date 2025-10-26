import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import './App.css';

function App() {
  const [markdown, setMarkdown] = useState('');

  useEffect(() => {
    fetch('/README.md')
      .then((response) => response.text())
      .then((text) => setMarkdown(text));
  }, []);

  // TODO: Initialiser l'état du compteur ici

  // TODO: Créer les fonctions increment, decrement et reset ici

  return (
    <div className="App">
      <div className="exercise-container">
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
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
    </div>
  );
}

export default App;