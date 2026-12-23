import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Shop.css';

const Category = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    axios.get("https://ecommerce-backend-phi-two-16.vercel.app/addProducts")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Search word product name, category, or description-ku related-ah iruntha filter aagum
  const filterProducts = products.filter((item) => {
    const word = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(word) ||
      item.category.toLowerCase().includes(word) ||
      item.Discription.toLowerCase().includes(word)
    );
  });

  // Cart & Wishlist functions
  const addToCart = (item) => {
    axios.post("https://ecommerce-backend-phi-two-16.vercel.app/cart", item)
      .then(() => alert("Added to Cart"))
      .catch((err) => console.log(err));
  };

  const addToWishlist = (item) => {
    axios.post("https://ecommerce-backend-phi-two-16.vercel.app/wishlist", item)
      .then((res) => alert(res.data.message))
      .catch((err) => console.log(err));
  };

  return (
    <div className="shop-container">
      <h1>CATEGORY PAGE</h1>

      {/* Search Box */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by product name, category..."
      />

      {/* View Details Popup */}
      {selectedProduct && (
        <div className="details-modal">
          <div className="details-box">
            <img src={selectedProduct.Image} alt={selectedProduct.name} />
            <h3>{selectedProduct.name} ({selectedProduct.category})</h3>
            <p>{selectedProduct.Discription}</p>
            <p>Price: ₹{selectedProduct.DiscountedPrice} (MRP: ₹{selectedProduct.Price} | {selectedProduct.OfferPercentage} OFF)</p>
            <p>⭐ {selectedProduct.ratings} ({selectedProduct.rattingUsers}) | Stock: {selectedProduct.Stock}</p>
            <button className="cart-btn" onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
            <button className="wish-btn" onClick={() => addToWishlist(selectedProduct)}>❤️</button>
            <button className="close-btn" onClick={() => setSelectedProduct(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Filtered Products */}
      <div className="product-grid">
        {filterProducts.map((item) => (
          <div className="product-card" key={item._id}>
            <img src={item.Image} alt={item.name} onClick={() => setSelectedProduct(item)} />
            <span className="cat-badge">{item.category}</span>
            <h3>{item.name}</h3>
            <p className="desc">{item.Discription}</p>
            <h4>
              ₹{item.DiscountedPrice} <span className="old-price">₹{item.Price}</span>
              <span className="offer"> ({item.OfferPercentage} OFF)</span>
            </h4>
            <p>⭐ {item.ratings} ({item.rattingUsers}) | Stock: {item.Stock}</p>

            <div className="card-btns">
              <button className="cart-btn" onClick={() => addToCart(item)}>Add to Cart</button>
              <button className="wish-btn" onClick={() => addToWishlist(item)}>❤️</button>
            </div>
            <button className="detail-btn" onClick={() => setSelectedProduct(item)}>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
