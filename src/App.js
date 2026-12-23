// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


// import React, { useEffect, useState } from 'react';
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './Header';
import Home from './Pages/Home';
import Shop from './Pages/Shop';
import Category from './Pages/Category';
import AddProduct from './Pages/AddProduct';
import Wishlist from './Pages/Wishlist';
import Cart from './Pages/Cart';
import MyOrders from './Pages/MyOrders';
import Login from './Pages/Login';
import AdminOrders from './Pages/AdminOrders';

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/category" element={<Category />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route path="/login" element={<Login />} />

        {/* Live-ah Admin role check panni pages open pannum */}
        <Route
          path="/addproduct"
          element={localStorage.getItem("role") === "admin" ? <AddProduct /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin-orders"
          element={localStorage.getItem("role") === "admin" ? <AdminOrders /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}

export default App;
