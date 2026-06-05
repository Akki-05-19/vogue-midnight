import React, { useContext } from 'react';
import { CartContext } from './CartContext'; // Corrected import
import Navbar from './Navbar'; // Don't forget to include your Navbar!

const products = [
  { name: 'Midnight Outerwear', price: 4999, img: 'mid.jpg' },
  { name: 'Evening Formalwear', price: 7499, img: 'eve.jpg' },
  { name: 'Dark Streetwear', price: 2299, img: 'streat.jpg' },
  { name: 'Velvet Collection', price: 3899, img: 'velvet.jpg' },
  { name: 'Aesthetic Accessories', price: 1199, img: 'acce.jpg' },
  { name: 'Obsidian Footwear', price: 5599, img: 'obsi.jpg' },
  { name: 'Shadow Denims', price: 3299, img: 'denims.jpg' },
  { name: 'Midnight Essentials', price: 1899, img: 'ese.jpg' }
];

export default function Home() {
  // Destructure from CartContext, not StoreContext
  const { addToCart, addToWishlist } = useContext(CartContext);

  return (
    <>
      <Navbar />
      <div className="space" id="home">
        <div className="hero">
          <h1>Embrace the Night Aesthetic</h1>
          <p>Premium dark fashion delivered across India.</p>
        </div>
      </div>
      
      <div className="space" id="products">
        <h2 className="title">Our Categories</h2>
        <div className="grid">
          {products.map((p, i) => (
            <div className="card" key={i}>
              <div className="pics"><img src={`/${p.img}`} alt={p.name} /></div>
              <h3>{p.name}</h3>
              <p className="price">Rs. {p.price}</p>
              <div className="btns">
                <button className="btn-buy" onClick={() => addToCart(p)}>Add To Cart</button>
                <button className="btn-love" onClick={() => addToWishlist(p)}>
                    <i className="fa-regular fa-heart"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space" id="about">
        <div className="box">
          <h2>Our Story</h2>
          <p>Vogue Midnight is India's destination for dark-themed fashion. We sell luxury aesthetics that look alternative and clean.</p>
        </div>
      </div>

      <div className="space" id="contact">
        <div className="box">
          <h2>Connect With Us</h2>
          <p>Email: support@voguemidnight.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>
    </>
  );
}