import { useState, useEffect } from 'react'
import './App.css'
import CardGrid from './components/CardGrid'


function App() {
  const [cards, setCards] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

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

  function shuffleCards(array){
    return [...array].sort(() => Math.random() - 0.5);
  }

  function handleCardClick(id){
    if(clickedCards.includes(id)){
      setScore(0);
      setClickedCards([]);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      setClickedCards([...clickedCards, id]);
      if(newScore > bestScore){
        setBestScore(newScore);
      }
    }
    setCards(shuffleCards(cards));
  }
  return (
    <div>
      <h1>Memory Card Game</h1>
      <p>Score: {score}</p>
      <p>Best Score: {bestScore}</p>
      <CardGrid cards={cards} onCardClick={handleCardClick}/>
    </div>
  )
  };

export default App
