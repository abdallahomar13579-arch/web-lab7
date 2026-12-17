import { useMemo } from "react";
import { useSearchParams } from "react-router";
import { fetchProducts } from "../api/productsApi";
import ProductCard from "../components/ProductCard";
import { useFetch } from "../hooks/useFetch";

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: products, loading, error } = useFetch(fetchProducts, []);

  const selectedCategory = searchParams.get("category") ?? "all";
  const searchQuery = searchParams.get("q") ?? "";

  const categories = useMemo(() => {
    if (!Array.isArray(products)) {
      return [];
    }
    const unique = new Set(
      products.map((item) => item.category).filter(Boolean)
    );
    return Array.from(unique).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) {
      return [];
    }
    const normalizedQ = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesTitle =
        !normalizedQ ||
        product.title.toLowerCase().includes(normalizedQ);
      return matchesCategory && matchesTitle;
    });
  }, [products, selectedCategory, searchQuery]);

  const updateParams = (nextCategory, nextQuery) => {
    const next = new URLSearchParams(searchParams);

    if (!nextCategory || nextCategory === "all") {
      next.delete("category");
    } else {
      next.set("category", nextCategory);
    }

    if (!nextQuery || nextQuery.trim() === "") {
      next.delete("q");
    } else {
      next.set("q", nextQuery);
    }

    setSearchParams(next);
  };

  const handleCategoryChange = (event) => {
    updateParams(event.target.value, searchQuery);
  };

  const handleSearchChange = (event) => {
    updateParams(selectedCategory, event.target.value);
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  return (
    <section className="page products-page">
      <div className="page-header">
        <h1>Products</h1>
        <p>Filter by category or search by product title.</p>
      </div>

      <div className="filters-bar">
        <label className="filter-field">
          <span>Search title</span>
          <input
            type="search"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="e.g. mascara"
          />
        </label>

        <label className="filter-field">
          <span>Category</span>
          <select value={selectedCategory} onChange={handleCategoryChange}>
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        {(selectedCategory !== "all" || searchQuery !== "") && (
          <button type="button" onClick={handleResetFilters}>
            Clear filters
          </button>
        )}
      </div>

      {loading && <p className="status-message">Loading products...</p>}

      {!loading && error && (
        <div className="status-message error-box" role="alert">
          <p>Could not load products: {error}</p>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="status-message empty-box">
          <p>No products match your current filters.</p>
          <button type="button" onClick={handleResetFilters}>
            Reset filters
          </button>
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}