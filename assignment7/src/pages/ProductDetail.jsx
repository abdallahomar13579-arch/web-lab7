import { useCallback } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { fetchProduct } from "../api/productsApi";
import { useFetch } from "../hooks/useFetch";
import { useCartStore } from "../store/cartStore";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const numericId = Number(id);
  const isValidId =
    typeof id === "string" && /^\d+$/.test(id) && Number.isInteger(numericId) && numericId > 0;

  const loadProduct = useCallback(
    (signal) => {
      if (!isValidId) {
        return Promise.reject(new Error("Product not found"));
      }
      return fetchProduct(numericId, signal);
    },
    [id, isValidId, numericId]
  );

  const { data: product, loading, error } = useFetch(loadProduct, [id]);

  const nextId = isValidId ? numericId + 1 : 1;

  return (
    <section className="page product-detail-page">
      <div className="detail-top-bar">
        <button type="button" onClick={() => navigate("/products")}>
          Back to Products
        </button>
        <Link to={`/products/${nextId}`}>Next product (#{nextId})</Link>
      </div>

      {loading && <p className="status-message">Loading product details...</p>}

      {!loading && error && (
        <div className="status-message error-box" role="alert">
          <h2>Product not found</h2>
          <p>{error}</p>
          <Link to="/products">Return to catalogue</Link>
        </div>
      )}

      {!loading && !error && product && (
        <div className="detail-card">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="detail-image"
          />
          <div className="detail-info">
            <span className="product-category">{product.category}</span>
            <h1>{product.title}</h1>
            <p className="detail-price">${product.price.toFixed(2)}</p>
            <p className="detail-description">{product.description}</p>
            <button type="button" onClick={() => addItem(product)}>
              Add to cart
            </button>
          </div>
        </div>
      )}
    </section>
  );
}