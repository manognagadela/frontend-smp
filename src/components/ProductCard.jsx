import { useContext } from "react";
import { useCart } from "../context/CartContext";
function ProductCard({ item }) {
    const { addToCart } = useCart();
  return (
    <div className="item-card">
      <div className="item-card-image">
        <img
          src={item.image}
          alt={item.name}
        />
      </div>

      <div className="item-card-body">
        <span className="item-card-label">
          {item.category}
        </span>

        <h2 className="item-name">
          {item.name}
        </h2>

        <p className="item-desc">
          {item.description}
        </p>
      </div>

      <div className="item-card-footer">
        <div>
          <div className="item-price">
            ₹{item.price}
          </div>

          <div className="item-meta">
            Free delivery
          </div>
        </div>

        <div className="item-card-actions">
        <button
          className="btn btn-primary"
          onClick={() => addToCart(item)}
        >
         Add to cart
       </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;