import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { CartContext } from './CartContext';

const Checkout = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const confirmOrder = () => {
    if (name === "") return alert("Please enter your name");
    if (cart.length === 0) return alert("Your cart is empty!");
    
    // Logic to clear cart and navigate to order.html equivalent
    navigate('/order');
  };

  return (
    <div>
      <Navbar />
      <div className="space">
        <h2 className="title">Shipping Details</h2>
        <div className="box form-box">
          <p>Enter Name:</p>
          <input type="text" className="field" placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
          
          <p>Enter Phone:</p>
          <input type="text" className="field" placeholder="Phone Number" />
          
          <p>Enter Email:</p>
          <input type="email" className="field" placeholder="Email Address" />
          
          <p>Select Payment Method:</p>
          <select className="field">
            <option value="cod">Cash on Delivery</option>
            <option value="card">Credit/Debit Card</option>
            <option value="upi">UPI</option>
          </select>

          <button className="btn-buy btn" onClick={confirmOrder}>Place Order</button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;