// src/components/PokemonCard.jsx
import React from "react";

const typeColors = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD",
};

const PokemonCard = ({ name, image, types }) => {
    return (
        <div
            className="pokemon-card"
            style={{
                background: "#fff",
                border: "2px solid #ddd",
                borderRadius: "12px",
                padding: "16px",
                textAlign: "center",
                width: "200px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
        >
            <img
                src={image}
                alt={name}
                style={{ width: "120px", height: "120px", objectFit: "contain" }}
            />
            <h3 style={{ textTransform: "capitalize", marginBottom: "8px" ,color:"#000"}}>
                {name}
            </h3>
            <div>
                {types.map((t, i) => {
                    const color = typeColors[t.type.name] || "#ccc";
                    return (
                        <span
                            key={i}
                            style={{
                                backgroundColor: color,
                                color: "white",
                                margin: "4px",
                                padding: "4px 10px",
                                borderRadius: "10px",
                                fontSize: "0.85rem",
                                textTransform: "capitalize",
                                display: "inline-block",
                            }}
                        >
                            {t.type.name}
                        </span>
                    );
                })}
            </div>
        </div>
    );
};

export default PokemonCard;
