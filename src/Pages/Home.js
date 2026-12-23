import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-bg">
      <div className="home-box">
        <h1>Welcome to Our Store</h1>
        <p>
          Your one-stop shop for Toys, Fashion, Electronics, and Gifts.
          Free shipping and easy exchange available!
        </p>

        {/* Categories */}
        <div className="home-categories">
          <span>Toys</span>
          <span>Fashion</span>
          <span>Electronics</span>
          <span>Gifts</span>
        </div>

        {/* Navigation Buttons */}
        <div className="home-buttons">
          <button className="shop-btn" onClick={() => navigate('/shop')}>
            SHOP NOW
          </button>
          <button className="explore-btn" onClick={() => navigate('/category')}>
            EXPLORE
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
