import { Link, useParams } from "react-router-dom";
import useRestaurants from "../hooks/useRestaurants.js";
import { useCart } from "../context/CartContext.jsx";
import MenuItem from "../components/MenuItem.jsx";
import { formatPrice } from "../utils/format.js";

export default function Restaurant() {
  const { id } = useParams();
  const { restaurants, loading, error, reload } = useRestaurants();
  const { cart, itemCount, subtotal, addItem, decreaseItem, getQuantity } = useCart();

  if (loading) {
    return <p className="result-count">Loading menu...</p>;
  }

  if (error) {
    return (
      <div className="state-box" role="alert">
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button type="button" className="btn btn-primary" onClick={reload}>
          Try again
        </button>
      </div>
    );
  }

  // The id in the URL is text, so convert it to a number before comparing.
  const restaurant = restaurants.find((r) => r.id === Number(id));

  if (!restaurant) {
    return (
      <div className="state-box">
        <h2>Restaurant not found</h2>
        <p>This restaurant may have been removed.</p>
        <Link to="/" className="btn btn-primary">
          Back to restaurants
        </Link>
      </div>
    );
  }

  const cartIsHere = cart.restaurant && cart.restaurant.id === restaurant.id;

  return (
    <>
      <Link to="/" className="back-link">
        ← All restaurants
      </Link>

      <section className="restaurant-head">
        <div className="restaurant-art" style={{ backgroundColor: restaurant.tint }} aria-hidden="true">
          {restaurant.image ? <img src={restaurant.image} alt="" /> : restaurant.emoji}
        </div>
        <div>
          <h1>{restaurant.name}</h1>
          <p className="card-cuisines">
            {restaurant.cuisines.join(", ")} in {restaurant.area}
          </p>
          <div className="card-meta">
            <span className="rating">★ {restaurant.rating.toFixed(1)}</span>
            <span>{restaurant.deliveryTime} min</span>
            <span>{formatPrice(restaurant.costForTwo)} for two</span>
          </div>
        </div>
      </section>

      <h2 className="section-title">Menu</h2>
      <ul className="menu-list">
        {restaurant.menu.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            quantity={getQuantity(item.id)}
            onAdd={() => addItem(restaurant, item)}
            onDecrease={() => decreaseItem(item.id)}
          />
        ))}
      </ul>

      {cartIsHere && itemCount > 0 && (
        <Link to="/cart" className="cart-bar">
          <span>
            {itemCount} {itemCount === 1 ? "item" : "items"} | {formatPrice(subtotal)}
          </span>
          <span>View cart</span>
        </Link>
      )}
    </>
  );
}
