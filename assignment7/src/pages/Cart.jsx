import { Link } from "react-router";
import { useCartStore } from "../store/cartStore";

export default function Cart() {
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <section className="page cart-page">
        <h1>Your Cart</h1>
        <p className="status-message empty-box">Your cart is currently empty.</p>
        <Link to="/products">Browse products</Link>
      </section>
    );
  }

  return (
    <section className="page cart-page">
      <div className="page-header">
        <h1>Your Cart</h1>
        <button type="button" onClick={clear}>
          Clear cart
        </button>
      </div>

      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id} className="cart-item">
            <div className="cart-item-info">
              <Link to={`/products/${item.id}`} className="cart-item-title">
                {item.title}
              </Link>
              <span className="cart-item-unit">
                ${item.price.toFixed(2)} each
              </span>
            </div>

            <div className="cart-item-controls">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.title}`}
                onClick={() => setQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span className="cart-item-qty">{item.quantity}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.title}`}
                onClick={() => setQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
              <span className="cart-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <strong>Total: ${totalPrice.toFixed(2)}</strong>
      </div>
    </section>
  );
}