import React from 'react';
import { Link } from 'react-router-dom';

const OrderPlaced = () => {
  return (
    <div className="space">
      <div className="box">
        <h1 className="success-text">Order Placed!</h1>
        <p>Thank you for shopping with us.</p>
        <div className="gap"></div>
        <Link to="/" className="btn-buy">Back to Home</Link>
      </div>
    </div>
  );
};

export default OrderPlaced;