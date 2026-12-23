import React, { useState } from 'react';
import './Shop.css';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // 1. Admin Login (Fixed Email & Password)
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem("role", "admin");
      localStorage.setItem("userEmail", email);
      alert("Admin Login Successful!");
      window.location.href = "/addproduct";
    } 
    // 2. Multiple Users Login (Entha user email & password pottalum ulla vidum)
    else if (email.trim() !== "" && password.trim() !== "") {
      localStorage.setItem("role", "user");
      localStorage.setItem("userEmail", email.trim().toLowerCase()); // Ovvoru user-kum avanga email save aagum
      alert(`Welcome ${email}! Login Successful!`);
      window.location.href = "/shop";
    } 
    else {
      alert("Please enter valid Email and Password!");
    }
  };

  return (
    <div className="shop-container">
      <h1>LOGIN 🔐</h1>

      <form onSubmit={handleLogin} style={{ maxWidth: "350px", margin: "25px auto" }}>
        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        <button type="submit" className="cart-btn" style={{ width: "100%", marginTop: "10px" }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
