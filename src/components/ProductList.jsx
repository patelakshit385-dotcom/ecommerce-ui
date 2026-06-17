import ProductCard from "./ProductCard";

const products = [
  {
  id: 1,
  name: "iPhone 15",
  price: "₹69,999",
  image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
},
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: "₹74,999",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
  },
  {
    id: 3,
    name: "HP Pavilion Laptop",
    price: "₹59,999",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: 4,
    name: "Boat Rockerz Headphones",
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 5,
    name: "Logitech Wireless Mouse",
    price: "₹799",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
  },
  {
    id: 6,
    name: "JBL Bluetooth Speaker",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500"
  }
];
const ProductList = ({ search }) => {

    const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(search.toLowerCase())
);

  return (
<section>
  <h2>Featured Products</h2>

  <div className="product-grid">
    {filteredProducts.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
      />
    ))}
  </div>
</section>
  );
};

export default ProductList;