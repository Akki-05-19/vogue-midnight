import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from './CartContext';

const Navbar = () => {
  const { cart, wishlist } = useContext(CartContext);

  return (
    <header className="nav">
      <div className="logo">VOGUE <span>MIDNIGHT</span></div>
      <div className="links">
        {/* Links to sections on Home page */}
        <a href="/#home">Home</a>
        <a href="/#products">Products</a>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
        
        {/* Navigation links for other pages */}
        <Link to="/wishlist"><i className="fa-regular fa-heart"></i> <span id="wish-count">{wishlist.length}</span></Link>
        <Link to="/cart"><i className="fa-solid fa-cart-shopping"></i> <span id="cart-count">{cart.length}</span></Link>
      </div>
    </header>
  );
};

export default Navbar;