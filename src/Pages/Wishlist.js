import React, { useState, useEffect } from 'react';
import axios from 'axios';


const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");

  // Wishlist items fetch pandrathu
  const getWishlist = () => {
    axios.get("https://ecommerce-backend-phi-two-16.vercel.app/wishlist")
      .then((res) => setWishlist(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getWishlist();
  }, []);

  // Search filter
  const filterWishlist = wishlist.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // Move to Cart
  const addToCart = (item) => {
    axios.post("https://ecommerce-backend-phi-two-16.vercel.app/cart", item)
      .then(() => alert("Moved to Cart!"))
      .catch((err) => console.log(err));
  };

  // Remove from Wishlist
  const removeWishlist = (id) => {
    axios.delete(`https://ecommerce-backend-phi-two-16.vercel.app/wishlist/${id}`)
      .then(() => getWishlist())
      .catch((err) => console.log(err));
  };

  return (
    <div className="shop-container">
      <h1>MY WISHLIST ❤️</h1>

      {/* Search Box */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search in Wishlist..."
      />

      <div className="product-grid">
        {filterWishlist.map((item) => (
          <div className="product-card" key={item._id}>
            <img src={item.Image} alt={item.name} />
            <span className="cat-badge">{item.category}</span>
            <h3>{item.name}</h3>
            <h4>
              ₹{item.DiscountedPrice} <span className="old-price">₹{item.Price}</span>
              <span className="offer"> ({item.OfferPercentage} OFF)</span>
            </h4>

            <div className="card-btns">
              <button className="cart-btn" onClick={() => addToCart(item)}>Add to Cart</button>
              <button className="wish-btn" onClick={() => removeWishlist(item._id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
