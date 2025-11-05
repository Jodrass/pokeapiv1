import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PokemonList from "./components/PokemonList.jsx";

function App() {
  return (
    <div
      style={{
        background: "linear-gradient(180deg, #f2f2f2, #d6e4ff)",
        minHeight: "100vh",
        padding: "20px 0",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#EF5350",
          fontFamily: "'Segoe UI', sans-serif",
          marginBottom: "20px",
        }}
      >
        Pokédex
      </h1>
      <PokemonList />
    </div>
  );
}

export default App;