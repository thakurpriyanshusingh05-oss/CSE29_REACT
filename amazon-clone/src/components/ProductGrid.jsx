import ProductCard from "./ProductCard";
import products from "../data/products";

function ProductGrid({ addToCart, searchTerm }) {

  const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes((searchTerm || "").toLowerCase())
);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-gray-100">

      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          price={product.price}
          image={product.image}
          addToCart={addToCart}
        />
      ))}

    </div>
  );
}

export default ProductGrid;