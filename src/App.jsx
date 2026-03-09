import { useState, useEffect } from 'react'
import './App.css'
import CardGrid from './components/CardGrid'


function App() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    async function fetchPokemon() {
      const ids = [1, 4, 7, 25, 39, 52, 133, 150];

      const requests = ids.map((id) =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      );

      const responses = await Promise.all(requests);
      const data = await Promise.all(responses.map((res) => res.json()));

      const pokemonCards = data.map((pokemon) => ({
        id: pokemon.id,
        image: pokemon.sprites.front_default,
        name: pokemon.name,
      }));

      setCards(pokemonCards);
    }

    fetchPokemon();
  }, []);

  return (
    <div>
      <h1>Memory Card Game</h1>
      <CardGrid cards={cards}/>
    </div>
  )
  };

export default App
