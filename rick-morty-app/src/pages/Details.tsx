import { useNavigate, useParams } from "react-router-dom";
import { getCharacterById, getLocation, getResidentNames } from "../services/characterService";
import type { Character } from "../types/character";
import { useEffect, useState } from "react";



export const Details = () => {
    const { id } = useParams<{ id: string }>();
    const [character, setCharacter] = useState<Character>();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [residents, setResidents] = useState<string[]>([]);

    const navigate = useNavigate();

    useEffect(() => {

        if (!id) return;

        setLoading(true);
        getCharacterById(id)
            .then((data) => {
                setCharacter(data);
            })
            .catch(() => setError("Error al datos del personaje"))
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        if (!character?.location.url) return;

        getLocation(character.location.url)
            .then((location) => getResidentNames(location.residents.slice(0, 10)))
            .then(setResidents)
            .catch(() => { });
    }, [character]);



    if (loading) return <p>Cargando...</p>;
    if (error) return <p>{error}</p>;
    if (!character) return <p>Personaje no encontrado</p>;

    return (
        <div className="detail-container">
            <img src={character.image} alt={character.name} />
            <h2>{character.name}</h2>
            <p>Estado: {character.status}</p>
            <p>Especie: {character.species}</p>
            <p>Género: {character.gender}</p>
            {character.type && <p>Tipo: {character.type}</p>}            <p>Localización: {character.location.name}</p>
            <p className="residents">
                Residentes en {character.location.name}: {residents.join(", ")}
            </p>

            <button className="back-button" onClick={() => navigate(-1)}>
                Volver
            </button>
        </div>



    )
};

