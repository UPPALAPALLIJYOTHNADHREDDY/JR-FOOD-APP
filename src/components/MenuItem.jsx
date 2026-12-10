import { formatPrice } from "../utils/format.js";

export default function MenuItem({ item, quantity, onAdd, onDecrease }) {
  return (
    <li className="menu-item">
      <div className="menu-info">
        <span
          className={`veg-mark ${item.veg ? "is-veg" : "is-nonveg"}`}
          role="img"
          aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
        />
        <h3 className="menu-name">{item.name}</h3>
        <p className="menu-price">{formatPrice(item.price)}</p>
        <p className="menu-desc">{item.description}</p>
      </div>

      {quantity === 0 ? (
        <button type="button" className="btn btn-add" onClick={onAdd}>
          Add
        </button>
      ) : (
        <div className="stepper" role="group" aria-label={`Quantity of ${item.name}`}>
          <button type="button" onClick={onDecrease} aria-label={`Remove one ${item.name}`}>
            −
          </button>
          <span aria-live="polite">{quantity}</span>
          <button type="button" onClick={onAdd} aria-label={`Add one more ${item.name}`}>
            +
          </button>
        </div>
      )}
    </li>
  );
}
