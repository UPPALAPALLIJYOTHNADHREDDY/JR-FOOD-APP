import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "plateful-cart";
const EMPTY_CART = { restaurant: null, items: [] };

// Read the saved cart when the app starts, so a refresh does not empty it.
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : EMPTY_CART;
  } catch {
    return EMPTY_CART;
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  // Save the cart every time it changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage can be blocked (private mode). The app still works without it.
    }
  }, [cart]);

  function addItem(restaurant, item) {
    const restaurantInfo = { id: restaurant.id, name: restaurant.name };

    // A cart can hold food from one restaurant only.
    if (cart.restaurant && cart.restaurant.id !== restaurant.id) {
      const startNew = window.confirm(
        `Your cart has items from ${cart.restaurant.name}. Clear it and start a new cart from ${restaurant.name}?`
      );
      if (!startNew) return;
      setCart({ restaurant: restaurantInfo, items: [{ ...item, qty: 1 }] });
      return;
    }

    setCart((prev) => {
      const exists = prev.items.some((i) => i.id === item.id);
      const items = exists
        ? prev.items.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev.items, { ...item, qty: 1 }];
      return { restaurant: restaurantInfo, items };
    });
  }

  function decreaseItem(itemId) {
    setCart((prev) => {
      const items = prev.items
        .map((i) => (i.id === itemId ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0);
      return { restaurant: items.length ? prev.restaurant : null, items };
    });
  }

  function removeItem(itemId) {
    setCart((prev) => {
      const items = prev.items.filter((i) => i.id !== itemId);
      return { restaurant: items.length ? prev.restaurant : null, items };
    });
  }

  function clearCart() {
    setCart(EMPTY_CART);
  }

  function getQuantity(itemId) {
    const found = cart.items.find((i) => i.id === itemId);
    return found ? found.qty : 0;
  }

  const itemCount = cart.items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const value = {
    cart,
    itemCount,
    subtotal,
    addItem,
    decreaseItem,
    removeItem,
    clearCart,
    getQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}
