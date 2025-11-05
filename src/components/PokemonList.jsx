// src/components/PokemonList.jsx
import React, { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";

const PokemonList = () => {
    const [pokemons, setPokemons] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPokemons = async () => {
            try {
                const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=445");
                const data = await res.json();

                const detailedPokemons = await Promise.all(
                    data.results.map(async (p) => {
                        const res = await fetch(p.url);
                        return await res.json();
                    })
                );

                setPokemons(detailedPokemons);
                setLoading(false);
            } catch (error) {
                console.error("Error cargando Pokémon:", error);
            }
        };

        fetchPokemons();
    }, []);

    if (loading) return <p style={{ textAlign: "center" }}>Cargando pokemons...</p>;

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                justifyItems: "center",
                gap: "24px",
                padding: "20px",
                maxWidth: "900px",
                margin: "0 auto", // <-- centrado horizontal
            }}
        >
            {pokemons.map((p) => (
                <PokemonCard
                    key={p.id}
                    name={p.name}
                    image={p.sprites.front_default}
                    types={p.types}
                />
            ))}
        </div>
    );
};

export default PokemonList;
