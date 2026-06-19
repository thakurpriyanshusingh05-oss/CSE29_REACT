import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";

function Home({ addToCart, searchTerm }) {
  return (
    <>
      <Hero />
      <ProductGrid
        addToCart={addToCart}
        searchTerm={searchTerm}
      />
    </>
  );
}

export default Home;