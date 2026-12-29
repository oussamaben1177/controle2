function ProductCard({ product }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <h4>{product.price} DH</h4>

      <button>Buy Now</button>
    </div>
  );
}

export default ProductCard;