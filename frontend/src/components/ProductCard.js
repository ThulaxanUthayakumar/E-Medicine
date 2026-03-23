function ProductCard({ product, onAddToCart }) {
  return (
    <div className="card">
      <img src={product.imageUrl} alt={product.name} className="product-image" />
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>{product.description}</p>
      <p>LKR {product.price}</p>
      <button onClick={() => onAddToCart(product.id)}>Add To Cart</button>
    </div>
  );
}

export default ProductCard;
