import ProductCard from "./ProductCard";

function ProductList() {

  const products = [
    {
      id: 1,
      name: "Laptop",
      description: "HP Laptop",
      price: 5000
    },
    {
      id: 2,
      name: "Phone",
      description: "Samsung Phone",
      price: 3000
    },
    {
      id: 3,
      name: "Mouse",
      description: "Wireless Mouse",
      price: 150
    },
    {
      id: 4,
      name: "Keyboard",
      description: "Mechanical Keyboard",
      price: 250
    }
  ];

  return (
    <section id="products">
      <h2>Our Products</h2>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;