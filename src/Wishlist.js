import React, { useContext } from 'react';
import Navbar from './Navbar';
import { CartContext } from './CartContext';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useContext(CartContext);

  const moveItemToCart = (item, index) => {
    addToCart(item);
    removeFromWishlist(index);
    alert("Moved to Cart!");
  };

  return (
    <div>
      <Navbar />
      <div className="space">
        <h2 className="title">Your Wishlist</h2>
        <div className="grid">
          {wishlist.length === 0 ? <p>Your wishlist is empty.</p> : 
            wishlist.map((item, index) => (
              <div className="card" key={index}>
                <div className="pics"><img src={item.img} alt={item.name} /></div>
                <h3>{item.name}</h3>
                <p className="price">Rs. {item.price}</p>
                <div className="btns">
                  <button className="btn-buy" onClick={() => moveItemToCart(item, index)}>Add To Cart</button>
                  <button className="btn-love" onClick={() => removeFromWishlist(index)}>
                    <i className='fa-solid fa-trash-can'></i>
                  </button>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default Wishlist;