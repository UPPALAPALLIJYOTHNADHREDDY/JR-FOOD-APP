import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          JR FOODS
        </Link>
        <NavLink to="/cart" className="cart-link">
          Cart
          {itemCount > 0 && (
            <span className="cart-badge" aria-label={`${itemCount} items in cart`}>
              {itemCount}
            </span>
          )}
        </NavLink>
      </div>
    </header>
  );
}
