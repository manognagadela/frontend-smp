import { Link } from "react-router-dom";
import { useState } from "react";
import items from "../data/items";
import ProductCard from "../components/ProductCard";
import CartSidebar from "../components/CartSidebar";


function Home() {
  const [search, setSearch] = useState("");
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <main className="page home-layout">
      <section className="home-hero">
        <div>
          <p className="hero-eyebrow">CURATED MARKETPLACE</p>
    <h1 className="hero-title">
      Discover premium products that feel made for you.
    </h1>

    <p className="hero-copy">
      Shop everyday favorites across home, tech, fitness, and lifestyle.
      Every item is selected for quality, value, and real usefulness.
    </p>

    <div className="hero-actions">
      <button className="btn">Browse Collections</button>

      <button className="btn btn-ghost">
        Contact Us
      </button>
    </div>
  </div>
</section>

 <div className="search-box">
   <span className="search-icon">🔍</span>

   <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
   />
 </div>
 <div className="home-layout">
 <div>
   <h2 className="section-title">Featured Products</h2>
      <section className="item-grid">
        {filteredItems.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </section>
      </div>
      <CartSidebar />
  </div>
    </main>
  );
}

export default Home;
