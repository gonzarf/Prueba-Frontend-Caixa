
import { Link } from "react-router-dom";
import type { Character } from "../types/character";
import { isFavorite, toggleFavorite } from "../services/characterService";
import { useState } from "react";

interface Props {
  character: Character;
}


export const Card = ({ character }: Props) => {
  const characterId = character.id;
  const [favorite, setFavorite] = useState(isFavorite(character.id));

  const handleToggle = () => {
    toggleFavorite(character.id);
    setFavorite(isFavorite(character.id));
  };
  return (
    <li className="character-card">
      <img src={character.image} alt={character.name} width={120} />
      <h3>{character.name}</h3>
      <p>Origen: {character.origin.name}</p>

      <Link to={`character/${characterId}`}>
        <button> Mostrar detalle </button>
      </Link>

      <button
        className={`favorite-button ${favorite ? "active" : ""}`}
        onClick={handleToggle}
      >
        <span className="material-symbols-outlined">
          favorite
        </span>
      </button>

    </li>
  );
};
