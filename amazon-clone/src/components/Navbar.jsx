function Navbar({ cartCount, searchTerm, setSearchTerm }) {
  return (
    <nav className="bg-[#131921] text-white flex items-center justify-between px-4 h-16">

      <h1 className="text-2xl font-bold">
        amazon
      </h1>

      <div className="flex w-[50%]">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 bg-white text-black border border-gray-300 outline-none"
        />

        <button className="bg-orange-400 px-4 text-black">
          🔍
        </button>
      </div>

    <div className="font-bold text-lg">
  🛒 {cartCount}
</div>

    </nav>
  );
}

export default Navbar;