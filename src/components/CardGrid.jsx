import Card from "./Card";

function CardGrid({ cards, onCardClick }) {
  return (
    <div className="cardGrid">
      {cards.map((card) => (
        <Card
          key={card.id}
          id={card.id}
          image={card.image}
          name={card.name}
          onCardClick={onCardClick}
        />
      ))}
    </div>
  );
}

export default CardGrid;