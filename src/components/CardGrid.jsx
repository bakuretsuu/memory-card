import Card from "./Card";
function CardGrid({cards}){
return(
  <div className="cardGrid">
      {cards.map((card) => (
        <Card key={card.id} image={card.image} name={card.name} />
      ))}
    </div>
);
}

export default CardGrid;