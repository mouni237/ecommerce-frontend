import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]); // User select panra products
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const userEmail = localStorage.getItem('userEmail') || localStorage.getItem('guestId') || 'guest@shop.com';

  // NaN varama price clean panra simple helper
  const cleanPrice = (val) => {
    if (!val) return 0;
    const num = parseFloat(String(val).replace(/[^0-9.]/g, ''));
    return isNaN(num) ? 0 : num;
  };

  // Cart items edukrom (userEmail route illana normal /cart fallback use pannum)
  const getCart = () => {
    axios.get(`https://ecommerce-backend-phi-two-16.vercel.app/cart/${userEmail}`)
      .then((res) => {
        if (res.data.length > 0) {
          setCart(res.data);
          setSelectedIds(res.data.map((item) => item._id));
        } else {
          axios.get("https://ecommerce-backend-phi-two-16.vercel.app/cart")
            .then((r) => {
              setCart(r.data);
              setSelectedIds(r.data.map((item) => item._id));
            });
        }
      })
      .catch(() => {
        axios.get("https://ecommerce-backend-phi-two-16.vercel.app/cart")
          .then((r) => {
            setCart(r.data);
            setSelectedIds(r.data.map((item) => item._id));
          })
          .catch((err) => console.log(err));
      });
  };

  useEffect(() => {
    getCart();
  }, []);

  // Product-a select / unselect panrathu
  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((itemId) => itemId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Quantity + or - panrathu
  const updateQty = (id, newQty) => {
    if (newQty < 1) return;
    // Screen-la udane update panna
    setCart(cart.map((item) => (item._id === id ? { ...item, qty: newQty } : item)));
    // Backend-layum save panna
    axios.put(`https://ecommerce-backend-phi-two-16.vercel.app/cart/${id}`, { qty: newQty })
      .catch((err) => console.log(err));
  };

  // User manual-aa Remove button click panna mattum delete aagum
  const removeCart = (id) => {
    axios.delete(`https://ecommerce-backend-phi-two-16.vercel.app/cart/${id}`)
      .then(() => {
        setCart(cart.filter((item) => item._id !== id));
        setSelectedIds(selectedIds.filter((itemId) => itemId !== id));
      })
      .catch((err) => console.log(err));
  };

  // Select panna products mattum filter pandrom
  const selectedItems = cart.filter((item) => selectedIds.includes(item._id));

  // Live Price, Discount & Delivery Calculation
  let originalTotal = 0;
  let productsTotal = 0;

  selectedItems.forEach((item) => {
    const qty = item.qty || 1;
    const orig = cleanPrice(item.Price);
    const disc = cleanPrice(item.DiscountedPrice);
    const finalItemPrice = disc > 0 ? disc : orig;

    originalTotal += (orig > 0 ? orig : finalItemPrice) * qty;
    productsTotal += finalItemPrice * qty;
  });

  const totalDiscount = originalTotal - productsTotal;
  const deliveryCharge = selectedItems.length > 0 ? 50 : 0;
  const grandTotal = productsTotal + deliveryCharge;

  // Order Place panrathu (Order place aanalum Cart-la irunthu product remove aagathu!)
  const placeOrder = () => {
    if (selectedItems.length === 0) {
      alert("Please select at least 1 product to place order!");
      return;
    }
    if (!customerName || !address || !phone) {
      alert("Please enter Name, Delivery Address & Phone Number!");
      return;
    }

    const orderData = {
      userEmail,
      customerName,
      address,
      phone,
      items: selectedItems,
      totalAmount: grandTotal,
      status: "Order Placed"
    };

    axios.post("https://ecommerce-backend-phi-two-16.vercel.app/orders", orderData)
      .then(() => {
        alert("Order Placed Successfully! Your items remain in Cart.");
        navigate("/myorders");
      })
      .catch((err) => {
        console.log(err);
        alert("Order failed! Check backend connection.");
      });
  };

  return (
    <div className="cart-page">
      <h1 className="cart-heading">MY CART 🛍️</h1>

      {/* Live Price & Discount Summary Box */}
      <div className="summary-card">
        <h3>Selected Items: {selectedItems.length} / {cart.length}</h3>
        <div className="summary-row">
          <span>Original Price:</span>
          <span>₹{originalTotal}</span>
        </div>
        {totalDiscount > 0 && (
          <div className="summary-row green-text">
            <span>Total Discount Savings:</span>
            <span>- ₹{totalDiscount}</span>
          </div>
        )}
        <div className="summary-row">
          <span>Selected Products Price:</span>
          <span>₹{productsTotal}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Charge:</span>
          <span>₹{deliveryCharge}</span>
        </div>
        <div className="summary-total">
          <span>Total Payable Amount:</span>
          <span>₹{grandTotal}</span>
        </div>
      </div>

      {/* Delivery Details Form */}
      {selectedItems.length > 0 && (
        <div className="checkout-box">
          <input
            type="text"
            placeholder="Enter Your Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button className="gold-btn" onClick={placeOrder}>
            Place Order ({selectedItems.length} Items • ₹{grandTotal})
          </button>
        </div>
      )}

      {/* Cart Products Grid */}
      <div className="cart-grid">
        {cart.map((item) => {
          const isSelected = selectedIds.includes(item._id);
          const orig = cleanPrice(item.Price);
          const disc = cleanPrice(item.DiscountedPrice);
          const hasOffer = disc > 0 && orig > disc;

          return (
            <div
              key={item._id}
              onClick={() => toggleSelect(item._id)}
              className={`cart-card ${isSelected ? 'selected-card' : ''}`}
            >
              {/* Select Checkbox + Category */}
              <div className="card-top">
                <label className="select-label">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}}
                  />
                  {isSelected ? "Selected" : "Click to Select"}
                </label>
                <span className="badge">{item.category}</span>
              </div>

              {/* Product Image */}
              <img src={item.Image} alt={item.name} className="cart-img" />

              {/* Product Details */}
              <h3 className="prod-title">{item.name}</h3>
              <p className="prod-rating">⭐ {item.ratings || 4.5} Rating</p>

              {/* Price & Discount */}
              {hasOffer ? (
                <div className="price-line">
                  <span className="old-price">₹{orig}</span>
                  <span className="new-price">₹{disc}</span>
                  <span className="off-badge">
                    {item.OfferPercentage || Math.round(((orig - disc) / orig) * 100)}% OFF
                  </span>
                </div>
              ) : (
                <div className="price-line">
                  <span className="new-price">₹{orig || disc}</span>
                  <span className="orig-badge">Original Price</span>
                </div>
              )}

              {/* Quantity Controls */}
              <div className="qty-box" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => updateQty(item._id, (item.qty || 1) - 1)}>-</button>
                <span>Qty: {item.qty || 1}</span>
                <button onClick={() => updateQty(item._id, (item.qty || 1) + 1)}>+</button>
              </div>

              {/* Manual Remove Button */}
              <button
                className="remove-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  removeCart(item._id);
                }}
              >
                Remove from Cart
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Navigation Buttons */}
      <div className="bottom-actions">
        <button className="outline-btn" onClick={() => navigate("/shop")}>
          ← Continue Shopping
        </button>
        <button className="gold-btn" onClick={() => navigate("/myorders")}>
          📦 My Orders (Track Order)
        </button>
      </div>
    </div>
  );
};

export default Cart;
