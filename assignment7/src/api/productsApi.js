const BASE_URL = "https://dummyjson.com";

export async function fetchProducts(signal) {
  const response = await fetch(`${BASE_URL}/products?limit=100`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch products (HTTP ${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data.products)) {
    throw new Error("Unexpected response format when loading products");
  }

  return data.products;
}

export async function fetchProduct(id, signal) {
  const response = await fetch(`${BASE_URL}/products/${id}`, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Product not found");
    }
    throw new Error(`Failed to fetch product (HTTP ${response.status})`);
  }

  return response.json();
}