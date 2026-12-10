import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { formatPrice } from "../utils/format.js";

const FREE_DELIVERY_ABOVE = 499;
const DELIVERY_FEE = 40;
const GST_RATE = 0.05;

export default function Cart() {
  const { cart, subtotal, addItem, decreaseItem, removeItem, clearCart } = useCart();
  const { user } = useAuth();
  const [placedOrder, setPlacedOrder] = useState(null);

  // Order placed: show a confirmation instead of the cart.
  if (placedOrder) {
    return (
      <div className="state-box">
        <h2>Order placed</h2>
        <p>
          Order <strong>#{placedOrder.number}</strong> from {placedOrder.restaurantName} is being
          prepared. You paid {formatPrice(placedOrder.total)} and it should arrive in about 35
          minutes.
        </p>
        <Link to="/" className="btn btn-primary">
          Order something else
        </Link>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="state-box">
        <h2>Your cart is empty</h2>
        <p>Pick a restaurant and add something tasty.</p>
        <Link to="/" className="btn btn-primary">
          Browse restaurants
        </Link>
      </div>
    );
  }

  const deliveryFee = subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  const gst = Math.round(subtotal * GST_RATE);
  const total = subtotal + deliveryFee + gst;

  function placeOrder() {
    setPlacedOrder({
      number: Math.floor(100000 + Math.random() * 900000),
      restaurantName: cart.restaurant.name,
      total,
    });
    clearCart();
  }

  return (
    <>
      <Link to={`/restaurant/${cart.restaurant.id}`} className="back-link">
        ← Back to {cart.restaurant.name}
      </Link>
      <h1 className="page-title">Your cart</h1>

      <div className="cart-layout">
        <ul className="cart-list">
          {cart.items.map((item) => (
            <li key={item.id} className="cart-row">
              <div>
                <h3 className="menu-name">{item.name}</h3>
                <p className="menu-price">{formatPrice(item.price)} each</p>
                <button type="button" className="text-btn" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
              <div className="cart-row-right">
                <div className="stepper" role="group" aria-label={`Quantity of ${item.name}`}>
                  <button type="button" onClick={() => decreaseItem(item.id)} aria-label={`Remove one ${item.name}`}>
                    −
                  </button>
                  <span aria-live="polite">{item.qty}</span>
                  <button type="button" onClick={() => addItem(cart.restaurant, item)} aria-label={`Add one more ${item.name}`}>
                    +
                  </button>
                </div>
                <strong>{formatPrice(item.price * item.qty)}</strong>
              </div>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2>Bill details</h2>
          <dl>
            <div>
              <dt>Item total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Delivery fee</dt>
              <dd>{deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</dd>
            </div>
            <div>
              <dt>GST (5%)</dt>
              <dd>{formatPrice(gst)}</dd>
            </div>
            <div className="summary-total">
              <dt>To pay</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          {deliveryFee > 0 && (
            <p className="hint">
              Add {formatPrice(FREE_DELIVERY_ABOVE - subtotal)} more for free delivery.
            </p>
          )}
          {user ? (
            <button type="button" className="btn btn-primary btn-full" onClick={placeOrder}>
              Place order
            </button>
          ) : (
            <Link to="/login" state={{ from: "/cart" }} className="btn btn-primary btn-full">
              Log in to place order
            </Link>
          )}
        </aside>
      </div>
    </>
  );
}
