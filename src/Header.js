import React from 'react';
import './Header.css';
import { FiSearch, FiUser, FiHeart, FiShoppingBag } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // "admin" or "user"

  const handleLogout = () => {
    localStorage.removeItem("role");
    alert("Logged Out!");
    navigate("/login");
  };

  return (
    <>
      <div>
        <marquee>Free Shipping. Easy exchange Available. 200/- Advance Required for Confirmation</marquee>
      </div>

      <div className="header-container">
        {/* Shopping Zone Logo */}
        <div>
          <Link to="/">
            <img
              height="80px"
              src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
              alt="Shopping Zone"
            />
          </Link>
        </div>

        {/* Navigation Links */}
        <div>
          <div className="menu">
            <Link to="/">HOME</Link>
            <Link to="/shop">SHOP</Link>
            <Link to="/category">CATEGORY</Link>
            <Link to="/myorders">MY ORDERS</Link>

            {/* Admin login panna mattum Admin Orders link theriyum */}
            {role === "admin" && (
              <Link to="/admin-orders" style={{ color: "#4caf50", fontWeight: "bold" }}>
                ADMIN ORDERS
              </Link>
            )}
          </div>
        </div>

        {/* Right Side Icons */}
        <div className="icons" style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <Link to="/category" style={{ color: "white" }} title="Search">
            <FiSearch />
          </Link>

          <Link to="/login" style={{ color: "white" }} title="Login">
            <FiUser />
          </Link>

          <Link to="/wishlist" style={{ color: "white" }} title="Wishlist">
            <FiHeart />
          </Link>

          <Link to="/cart" style={{ color: "white" }} title="Cart">
            <FiShoppingBag />
          </Link>

          {/* Admin login panna mattum '+' (Add Product) button theriyum */}
          {role === "admin" && (
            <Link
              to="/addproduct"
              style={{ color: "#4caf50", textDecoration: "none", fontSize: "24px", fontWeight: 900 }}
              title="Add Product"
            >
              +
            </Link>
          )}

          {/* Login panniruntha Logout button theriyum */}
          {role && (
            <button
              onClick={handleLogout}
              style={{
                background: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "bold"
              }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;












// import React from 'react'
// import './Header.css'
// import {FiSearch,FiUser,FiHeart,FiShoppingBag} from 'react-icons/fi';
// import {Link} from 'react-router-dom';
// const Header = () => {
//   return (
//     <>
    
//     <div>
//         <marquee>Free Shipping. Easy exchange Available.  200/- Advance Required for Confirmationnn</marquee>
//     </div>
//     <div className="header-container">
//       <div>
//         <img height="80px" src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"/>
//         </div>
//       <div>
//         <div className='menu'>
//             <Link to="/">HOME</Link>
//             <Link to="/shop">SHOP</Link>
//             <Link to="/category">CATEGORY</Link>
           
//         </div>
//       </div>
//       <div className='icons'>
//         <FiSearch/>
//         <FiUser/>
//         <FiHeart/>
//         <FiShoppingBag/>
//         <Link style={{color:"white",textDecoration:"none",fontSize:"20px",fontWeight:900}}to='addproduct'>+</Link>
//       </div>
//     </div>
//     </>
//   )
// }

// export default Header
