import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <img src={product.image} alt={product.title} className="product-image" />
      </Link>

      <div className="product-info">
        <p className="category">{product.category}</p>

        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>

        <p className="rating">
          ⭐ {product.rating?.rate ?? "N/A"} ({product.rating?.count ?? 0})
        </p>

        <p className="price">${product.price.toFixed(2)}</p>

        <button
          className="primary-button"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;