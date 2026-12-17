import { Link } from "react-router";
import { useCartStore } from "../store/cartStore";

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-thumb-link">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-thumb"
          loading="lazy"
        />
      </Link>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <div className="product-card-actions">
          <Link to={`/products/${product.id}`}>Details</Link>
          <button type="button" onClick={() => addItem(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}