function ProductCard({ title, price, image, addToCart }) {
  return (
    <div className="bg-white shadow-md p-4 rounded hover:shadow-xl">
      <img
        src={image}
        alt={title}
        className="h-48 w-full object-cover rounded"
      />

      <h2 className="font-bold text-lg mt-3">
        {title}
      </h2>

      <p className="text-green-600 font-semibold">
        ₹{price}
      </p>

      <button
        onClick={addToCart}
        className="mt-3 bg-yellow-400 px-4 py-2 rounded hover:bg-yellow-500"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;