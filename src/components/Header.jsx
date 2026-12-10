import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          JR FOODS
        </Link>
        <div className="header-right">
          <NavLink to="/cart" className="cart-link">
            Cart
            {itemCount > 0 && (
              <span className="cart-badge" aria-label={`${itemCount} items in cart`}>
                {itemCount}
              </span>
            )}
          </NavLink>
          {user ? (
            <>
              <span className="user-name">Hi, {user.name.split(" ")[0]}</span>
              <button type="button" className="btn-logout" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login" className="login-link">
              Log in
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}
