function Card({ restaurantName, img, h }) {
  return (
    <div className="card">
      <img src={img} alt={restaurantName} />
      <h3>{restaurantName}</h3>
      <p>{h}</p>
    </div>
  );
}

export default Card;