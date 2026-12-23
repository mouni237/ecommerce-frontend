import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './AddProduct.css';

function AddProduct() {
  const navigate = useNavigate();

  const [Product, setProduct] = useState({
    name: sessionStorage.getItem("name") || "",
    category: sessionStorage.getItem("category") || "",
    Price: sessionStorage.getItem("Price") || "",
    DiscountedPrice: sessionStorage.getItem("DiscountedPrice") || "",
    OfferPercentage: sessionStorage.getItem("OfferPercentage") || "",
    ratings: sessionStorage.getItem("ratings") || "",
    rattingUsers: sessionStorage.getItem("rattingUsers") || "",
    Image: sessionStorage.getItem("Image") || "",
    Discription: sessionStorage.getItem("Discription") || "",
    Stock: sessionStorage.getItem("Stock") || ""
  });

  const handleChange = (e) => {
    setProduct({ ...Product, [e.target.name]: e.target.value });
    sessionStorage.setItem(e.target.name, e.target.value);
  };

  const handleAdd = () => {
    axios.post('https://ecommerce-backend-phi-two-16.vercel.app/addProducts', Product)
      .then((res) => {
        if (res.data.success) {
          alert("Product Saved to MongoDB!");
          sessionStorage.clear();
          navigate('/shop');
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="add-product-bg">
      <div className="add-product-card">
        <h2>Add New Product</h2>

        <div className='textField'>
          <TextField name="name" onChange={handleChange} value={Product.name} label="Product Name" />
          <TextField name="category" onChange={handleChange} value={Product.category} label="Category" />
          <TextField name="Price" onChange={handleChange} value={Product.Price} label="Price" />
          <TextField name="DiscountedPrice" onChange={handleChange} value={Product.DiscountedPrice} label="DiscountedPrice" />
          <TextField name="OfferPercentage" onChange={handleChange} value={Product.OfferPercentage} label="OfferPercentage" />
        </div>

        <div className='textField'>
          <TextField name="ratings" onChange={handleChange} value={Product.ratings} label="ratings" />
          <TextField name="rattingUsers" onChange={handleChange} value={Product.rattingUsers} label="rattingUsers" />
          <TextField name="Image" onChange={handleChange} value={Product.Image} label="Image" />
          <TextField name="Discription" onChange={handleChange} value={Product.Discription} label="Discription" />
          <TextField name="Stock" onChange={handleChange} value={Product.Stock} label="Stock" />
        </div>

        {Product.Image && (
          <div className="preview-box">
            <img src={Product.Image} alt="Product Preview" className="preview-img" />
          </div>
        )}

        <div className='buttonTextField'>
          <Button variant="contained" className="add-btn" onClick={handleAdd}>
            ADD PRODUCT
          </Button>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;
