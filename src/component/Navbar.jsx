import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        ShopNest
      </NavLink>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/cart" className="cart-link">
          Cart <span className="cart-badge">{itemCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;