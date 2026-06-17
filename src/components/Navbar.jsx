const Navbar = ({ search, setSearch }) => {
  return (
    <nav>
      <h2>Flipkart</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </nav>
  );
};

export default Navbar;