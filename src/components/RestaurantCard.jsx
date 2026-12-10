import { Link } from "react-router-dom";
import { formatPrice } from "../utils/format.js";

export default function RestaurantCard({ restaurant }) {
  const { id, name, cuisines, rating, deliveryTime, costForTwo, area, emoji, tint, image } =
    restaurant;

  return (
    <Link to={`/restaurant/${id}`} className="card">
      <div className="card-art" style={{ backgroundColor: tint }}>
        {image ? (
          <img src={image} alt={name} loading="lazy" />
        ) : (
          <span className="card-art-emoji" aria-hidden="true">
            {emoji}
          </span>
        )}
        <span className="card-time">{deliveryTime} min</span>
        <span className="card-rating">★ {rating.toFixed(1)}</span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p className="card-cuisines">{cuisines.join(", ")}</p>
        <div className="card-meta">
          <span>{area}</span>
          <span>{formatPrice(costForTwo)} for two</span>
        </div>
      </div>
    </Link>
  );
}