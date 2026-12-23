import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Stepper, Step, StepLabel } from '@mui/material';
import './MyOrders.css';

const steps = ['Order Placed', 'In Transit', 'Out for Delivery', 'Delivered'];

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const userEmail = localStorage.getItem('userEmail') || localStorage.getItem('guestId');

  // NaN varama price clean panra simple helper
  const cleanPrice = (val) => {
    if (!val) return 0;
    const num = parseFloat(String(val).replace(/[^0-9.]/g, ''));
    return isNaN(num) ? 0 : num;
  };

  useEffect(() => {
    if (userEmail) {
      axios.get(`https://ecommerce-backend-phi-two-16.vercel.app/orders/user/${userEmail}`)
        .then((res) => setOrders(res.data))
        .catch((err) => console.log(err));
    }
  }, [userEmail]);

  return (
    <div className="orders-page">
      <h1 className="orders-title">MY ORDERS 📦</h1>

      {orders.length === 0 ? (
        <div className="empty-box">
          <h3>No orders placed yet!</h3>
          <button className="premium-btn" onClick={() => navigate('/shop')}>
            Explore Shop
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const activeStep = steps.indexOf(order.status);
            const deliveryCharge = 50;

            // Original Total & Final Products Total calculate pandrom
            let originalTotal = 0;
            let productsTotal = 0;

            (order.items || []).forEach((item) => {
              const qty = item.qty || 1;
              const orig = cleanPrice(item.Price);
              const disc = cleanPrice(item.DiscountedPrice);
              const finalItemPrice = disc > 0 ? disc : orig;

              originalTotal += (orig > 0 ? orig : finalItemPrice) * qty;
              productsTotal += finalItemPrice * qty;
            });

            const totalSaved = originalTotal - productsTotal;
            const grandTotal = productsTotal + deliveryCharge;

            return (
              <div className="order-card" key={order._id}>
                {/* Top Header */}
                <div className="order-header">
                  <div>
                    <span className="order-id">Order ID: #{order._id.slice(-6).toUpperCase()}</span>
                    <p className="delivery-info">
                      <b>{order.customerName}</b> • {order.phone} • {order.address}
                    </p>
                  </div>
                  <span className="status-pill">{order.status || 'Order Placed'}</span>
                </div>

                {/* Product Items */}
                {order.items && order.items.map((item, idx) => {
                  const orig = cleanPrice(item.Price);
                  const disc = cleanPrice(item.DiscountedPrice);
                  const hasOffer = disc > 0 && orig > disc;

                  return (
                    <div className="order-item" key={idx}>
                      <img src={item.Image} alt={item.name} className="item-img" />
                      <div className="item-details">
                        <span className="item-cat">{item.category}</span>
                        <h3>{item.name}</h3>
                        <p className="item-rating">⭐ {item.ratings || 4.5} Rating | Qty: {item.qty || 1}</p>

                        {/* Offer irundha Discounted Price, illana Original Price */}
                        {hasOffer ? (
                          <p className="item-price">
                            <span className="strike-price">₹{orig}</span>
                            <span className="final-price">₹{disc}</span>
                            <span className="offer-tag">{item.OfferPercentage || Math.round(((orig - disc) / orig) * 100)}% OFF</span>
                          </p>
                        ) : (
                          <p className="item-price">
                            <span className="final-price">₹{orig || disc}</span>
                            <span className="no-offer-tag">Original Price</span>
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Full Price Summary Box */}
                <div className="bill-box">
                  <div className="bill-row">
                    <span>Original Product Price:</span>
                    <span>₹{originalTotal}</span>
                  </div>
                  {totalSaved > 0 && (
                    <div className="bill-row discount-row">
                      <span>Discount Savings:</span>
                      <span>- ₹{totalSaved}</span>
                    </div>
                  )}
                  <div className="bill-row">
                    <span>Net Products Amount:</span>
                    <span>₹{productsTotal}</span>
                  </div>
                  <div className="bill-row">
                    <span>Delivery Charge:</span>
                    <span>₹{deliveryCharge}</span>
                  </div>
                  <div className="bill-total">
                    <span>Total Amount Paid:</span>
                    <span>₹{grandTotal}</span>
                  </div>
                </div>

                {/* Single Tracking System */}
                <div className="tracking-box">
                  <p className="tracking-label">🚚 Order Tracking</p>
                  <Stepper activeStep={activeStep === -1 ? 0 : activeStep} alternativeLabel>
                    {steps.map((label) => (
                      <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
