import React, { useContext } from 'react';
import Navbar from './Navbar';
import { CartContext } from './CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div>
      <Navbar />
      <div className="space">
        <h2 className="title">Your Shopping Cart</h2>
        <div className="box">
          <table className="item-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, i) => (
                <tr key={i}>
                  <td>
                    <img src={`/${item.img}`} alt={item.name} style={{width: '50px', height: '65px', objectFit: 'cover', marginRight: '10px', verticalAlign: 'middle'}} />
                    <span>{item.name}</span>
                  </td>
                  <td>{item.price}</td>
                  <td>
                    <button className="btn-buy" onClick={() => removeFromCart(i)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="total-box">
            <h3>Total: Rs. {total}</h3>
            <button className="btn-buy" onClick={() => navigate('/checkout')}>Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;