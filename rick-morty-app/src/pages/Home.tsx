import { useEffect, useState } from "react";
import { getCharacters, type ApiResponse } from "../services/characterService";
import type { Character } from "../types/character";
import type { Filter } from "../types/filter";
import { Filters } from "./Filters";
import { Card } from "../components/card";

export const Home = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<ApiResponse | null>(null);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<Filter>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getCharacters(currentUrl ?? undefined, filters)
      .then((data) => {
        setCharacters(data.results);
        setInfo(data.info);
      })
      .catch(() => setError("Error al cargar los personajes"))
      .finally(() => setLoading(false));
  }, [currentUrl, filters]);

  useEffect(() => {
    setCurrentUrl(null);
  }, [filters]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h2>Lista de personajes</h2>

      <Filters
        onSearch={(newFilters) => {
          setFilters(newFilters);
          setCurrentUrl(null);
        }}
      />

      <ul className="character-grid">
        {characters.map((character) => (
          <Card key={character.id} character={character} />
        ))}
      </ul>

      <div className="pagination">
        <button className="character-card-details-button"
          onClick={() => setCurrentUrl(info?.prev ?? null)}
          disabled={!info?.prev}
        >
          Anterior
        </button>

        <button
          onClick={() => 
            setCurrentUrl(info?.next ?? null)}
          disabled={!info?.next}
        >
          Siguiente
        </button>
      </div>
    </section>
  );
};
