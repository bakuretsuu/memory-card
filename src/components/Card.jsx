function Card({ id, image, name }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <p>{name}</p>
    </div>
  );
}

export default Card;