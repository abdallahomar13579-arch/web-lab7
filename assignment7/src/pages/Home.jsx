import { Link } from "react-router";

export default function Home() {
  return (
    <section className="page home-page">
      <h1>Welcome to DummyShop</h1>
      <p>
        Browse products from the DummyJSON catalogue, filter by category or
        keyword with shareable URLs, and manage your cart.
      </p>
      <div className="hero-actions">
        <Link to="/products" className="primary-link">
          Browse Catalogue
        </Link>
        <Link to="/cart">Go to Cart</Link>
      </div>
    </section>
  );
}