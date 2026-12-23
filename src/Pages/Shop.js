import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Shop.css';

function Shop() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    axios.get('https://ecommerce-backend-phi-two-16.vercel.app/addProducts')
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleAddToCart = (item) => {
    axios.post('https://ecommerce-backend-phi-two-16.vercel.app/cart', item)
      .then(() => alert(`${item.name} added to Cart!`))
      .catch((err) => console.log(err));
  };

  const handleAddToWishlist = (item) => {
    axios.post('https://ecommerce-backend-phi-two-16.vercel.app/wishlist', item)
      .then((res) => alert(res.data.message))
      .catch((err) => console.log(err));
  };

  return (
    <div className="shop-container">
      <h2>Shop Products</h2>

      {/* Product Details Popup (Click "View Details" to open) */}
      {selectedProduct && (
        <div className="details-modal">
          <div className="details-box">
            <img src={selectedProduct.Image} alt={selectedProduct.name} />
            <h3>{selectedProduct.name} ({selectedProduct.category})</h3>
            <p>{selectedProduct.Discription}</p>
            <p>
              <strong>Price:</strong> ₹{selectedProduct.DiscountedPrice} (MRP: ₹{selectedProduct.Price} | {selectedProduct.OfferPercentage} OFF)
            </p>
            <p>⭐ {selectedProduct.ratings} ({selectedProduct.rattingUsers} reviews) | Stock: {selectedProduct.Stock}</p>
            <div className="card-btns">
              <button className="cart-btn" onClick={() => handleAddToCart(selectedProduct)}>Add to Cart</button>
              <button className="wish-btn" onClick={() => handleAddToWishlist(selectedProduct)}>❤️ Wishlist</button>
              <button className="close-btn" onClick={() => setSelectedProduct(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* All Products Grid */}
      <div className="product-grid">
        {products.map((item) => (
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
              <button className="cart-btn" onClick={() => handleAddToCart(item)}>Add to Cart</button>
              <button className="wish-btn" onClick={() => handleAddToWishlist(item)}>❤️</button>
            </div>
            <button className="detail-btn" onClick={() => setSelectedProduct(item)}>
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;
