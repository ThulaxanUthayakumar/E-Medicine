import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const loadProducts = async () => {
    const res = await api.get(`/products?search=${search}`);
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addToCart = async (productId) => {
    try {
      await api.post("/cart", {
        productId,
        quantity: 1
      });
      setMessage("Added to cart successfully");
    } catch (error) {
      setMessage("Please login first to add items to cart");
    }
  };

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="toolbar">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products"
        />
        <button onClick={loadProducts}>Search</button>
      </div>
      {message && <p>{message}</p>}
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Home;
