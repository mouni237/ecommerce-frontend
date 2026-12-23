import React from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiUser, FiHeart, FiShoppingBag } from 'react-icons/fi';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/shop" className="logo">SHOP</Link>

      <div className="nav-icons">
        <Link to="/category"><FiSearch size={22} /></Link>
        <Link to="/admin-login"><FiUser size={22} /></Link> {/* Person icon -> Admin Login */}
        <Link to="/wishlist"><FiHeart size={22} /></Link>
        <Link to="/cart"><FiShoppingBag size={22} /></Link>
      </div>
    </nav>
  );
};

export default Navbar;
