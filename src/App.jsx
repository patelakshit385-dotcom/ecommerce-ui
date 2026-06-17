import { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
      />

      <Banner />

      <ProductList search={search} />

      <Footer />
    </>
  );
}

export default App;